import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import { MongoClient, type Collection } from "mongodb";

/**
 * Storage for the Blessings Wall. Server-only.
 *
 * - **MongoDB** when `MONGODB_URI` is set (and optionally `MONGODB_DB`,
 *   default "wedding"). Required on Vercel and any other serverless host:
 *   their disk is read-only and wiped between requests, so a file cannot
 *   hold blessings there.
 * - **A JSON file** otherwise (`data/blessings.json`, or `BLESSINGS_FILE`),
 *   for `next dev` or `next start` on a machine with a lasting disk.
 */

export interface Blessing {
  id: string;
  name: string;
  message: string;
  /** ISO timestamp. */
  createdAt: string;
}

interface Store {
  list(limit: number): Promise<Blessing[]>;
  add(name: string, message: string, clientKey: string): Promise<Blessing>;
  countRecent(clientKey: string, since: Date): Promise<number>;
}

/* ------------------------------------------------------------------ MongoDB */

interface BlessingDoc {
  name: string;
  message: string;
  createdAt: Date;
  /** Hashed visitor key, used only for rate limiting. Never sent to clients. */
  clientKey: string;
}

/**
 * One connection per server process, parked on `globalThis` so hot reloads
 * and warm serverless invocations reuse it.
 */
const globalForStore = globalThis as typeof globalThis & {
  _blessingsMongo?: Promise<Collection<BlessingDoc>>;
  _blessingsQueue?: Promise<unknown>;
};

function mongoCollection(uri: string): Promise<Collection<BlessingDoc>> {
  if (!globalForStore._blessingsMongo) {
    globalForStore._blessingsMongo = (async () => {
      // Short timeouts so an unreachable database (e.g. the host's IP not in
      // Atlas → Network Access) shows an error in seconds, not 30s.
      const client = await new MongoClient(uri, {
        appName: "wedding-blessings",
        serverSelectionTimeoutMS: 6000,
        connectTimeoutMS: 6000,
      }).connect();
      const blessings = client
        .db(process.env.MONGODB_DB || "wedding")
        .collection<BlessingDoc>("blessings");
      await Promise.all([
        blessings.createIndex({ createdAt: -1 }),
        blessings.createIndex({ clientKey: 1, createdAt: -1 }),
      ]);
      return blessings;
    })().catch((error) => {
      // Don't cache a failed connection: let the next request retry.
      globalForStore._blessingsMongo = undefined;
      throw error;
    });
  }
  return globalForStore._blessingsMongo;
}

function mongoStore(uri: string): Store {
  return {
    async list(limit) {
      const docs = await (await mongoCollection(uri))
        .find({}, { projection: { clientKey: 0 } })
        .sort({ createdAt: -1 })
        .limit(limit)
        .toArray();
      return docs.map((doc) => ({
        id: doc._id.toHexString(),
        name: doc.name,
        message: doc.message,
        createdAt: doc.createdAt.toISOString(),
      }));
    },
    async add(name, message, clientKey) {
      const createdAt = new Date();
      const { insertedId } = await (await mongoCollection(uri)).insertOne({
        name,
        message,
        createdAt,
        clientKey,
      });
      return { id: insertedId.toHexString(), name, message, createdAt: createdAt.toISOString() };
    },
    async countRecent(clientKey, since) {
      return (await mongoCollection(uri)).countDocuments({ clientKey, createdAt: { $gte: since } });
    },
  };
}

/* --------------------------------------------------------------- JSON file */

interface StoredBlessing extends Blessing {
  clientKey: string;
}

function fileStore(): Store {
  // The ignore comments stop the bundler from tracing (copying) the whole
  // project into the server build because of this runtime path.
  const FILE = path.resolve(
    /*turbopackIgnore: true*/ process.env.BLESSINGS_FILE ||
      path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "blessings.json"),
  );

  async function readAll(): Promise<StoredBlessing[]> {
    try {
      const parsed: unknown = JSON.parse(await readFile(FILE, "utf8"));
      return Array.isArray(parsed) ? (parsed as StoredBlessing[]) : [];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  }

  /** Write to a temp file, then swap it in, so a crash never leaves half a file. */
  async function writeAll(blessings: StoredBlessing[]): Promise<void> {
    await mkdir(path.dirname(FILE), { recursive: true });
    const temp = `${FILE}.${process.pid}.tmp`;
    await writeFile(temp, `${JSON.stringify(blessings, null, 2)}\n`, "utf8");
    await rename(temp, FILE);
  }

  /** One write at a time, so two guests posting together can't overwrite each other. */
  function serialized<T>(task: () => Promise<T>): Promise<T> {
    const run = (globalForStore._blessingsQueue ?? Promise.resolve()).then(task, task);
    globalForStore._blessingsQueue = run.catch(() => undefined);
    return run;
  }

  return {
    async list(limit) {
      return (await readAll())
        .slice(-limit)
        .reverse()
        .map(({ id, name, message, createdAt }) => ({ id, name, message, createdAt }));
    },
    async add(name, message, clientKey) {
      const blessing: Blessing = {
        id: randomUUID(),
        name,
        message,
        createdAt: new Date().toISOString(),
      };
      await serialized(async () => {
        const all = await readAll();
        all.push({ ...blessing, clientKey });
        await writeAll(all);
      });
      return blessing;
    },
    async countRecent(clientKey, since) {
      const from = since.getTime();
      return (await readAll()).filter(
        (entry) => entry.clientKey === clientKey && Date.parse(entry.createdAt) >= from,
      ).length;
    },
  };
}

/* ------------------------------------------------------------------ Choice */

function store(): Store {
  const uri = process.env.MONGODB_URI?.trim();
  if (uri) return mongoStore(uri);
  if (process.env.VERCEL) {
    // Fail loudly in the logs instead of silently losing every blessing.
    throw new Error(
      "MONGODB_URI is not set. Vercel's disk is read-only, so the Blessings Wall needs MongoDB there: add MONGODB_URI in Vercel → Settings → Environment Variables and redeploy.",
    );
  }
  return fileStore();
}

/** Newest first. */
export function listBlessings(limit = 200): Promise<Blessing[]> {
  return store().list(limit);
}

export function addBlessing(name: string, message: string, clientKey: string): Promise<Blessing> {
  return store().add(name, message, clientKey);
}

/** Allows `limit` blessings per `windowSeconds` from one visitor key. */
export async function allowPost(clientKey: string, limit = 5, windowSeconds = 600): Promise<boolean> {
  const since = new Date(Date.now() - windowSeconds * 1000);
  return (await store().countRecent(clientKey, since)) < limit;
}
