import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import { BlobPreconditionFailedError, get, put } from "@vercel/blob";

/**
 * Storage for the Blessings Wall. Server-only. All blessings live in one JSON
 * list, kept in one of two places:
 *
 * - **Vercel Blob** on Vercel (when `BLOB_READ_WRITE_TOKEN` is set, which
 *   Vercel does by itself once a Blob store is connected to the project).
 *   Vercel's own disk is read-only and wiped between requests, so a file
 *   there would lose every blessing. The list is one private file,
 *   `blessings/wall.json`, viewable in Vercel → Storage.
 * - **A JSON file on disk** everywhere else: `data/blessings.json` (or
 *   `BLESSINGS_FILE`), for `next dev` or `next start` on your own machine.
 */

export interface Blessing {
  id: string;
  name: string;
  message: string;
  /** ISO timestamp. */
  createdAt: string;
}

interface StoredBlessing extends Blessing {
  /** Hashed visitor key, used only for rate limiting. Never sent to clients. */
  clientKey: string;
}

interface Store {
  readAll(): Promise<StoredBlessing[]>;
  /** Adds one blessing without losing any posted at the same moment. */
  append(entry: StoredBlessing): Promise<void>;
}

function parseList(text: string): StoredBlessing[] {
  const parsed: unknown = JSON.parse(text);
  return Array.isArray(parsed) ? (parsed as StoredBlessing[]) : [];
}

/* ------------------------------------------------------------- Vercel Blob */

const BLOB_PATH = "blessings/wall.json";

function blobStore(): Store {
  /** The list and its version tag (etag), or an empty list if none yet. */
  async function load(): Promise<{ list: StoredBlessing[]; etag?: string }> {
    // useCache: false reads the latest copy, never a stale CDN one.
    const result = await get(BLOB_PATH, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return { list: [] };
    const text = await new Response(result.stream).text();
    return { list: parseList(text), etag: result.blob.etag };
  }

  return {
    async readAll() {
      return (await load()).list;
    },
    async append(entry) {
      // Optimistic write: only replace the file if nobody changed it since we
      // read it (ifMatch). If someone did, read again and retry.
      for (let attempt = 0; attempt < 6; attempt++) {
        const { list, etag } = await load();
        list.push(entry);
        try {
          await put(BLOB_PATH, JSON.stringify(list), {
            access: "private",
            contentType: "application/json",
            addRandomSuffix: false,
            cacheControlMaxAge: 60,
            ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
          });
          return;
        } catch (error) {
          // Lost the race: another guest posted first (changed etag), or
          // created the very first file a moment before us.
          const raced =
            error instanceof BlobPreconditionFailedError ||
            (!etag && error instanceof Error && /already exists/i.test(error.message));
          if (!raced) throw error;
          await new Promise((resolve) => setTimeout(resolve, 50 + Math.random() * 150));
        }
      }
      throw new Error("Blessings wall is busy: too many simultaneous posts.");
    },
  };
}

/* ---------------------------------------------------------- File on disk */

function fileStore(): Store {
  // The ignore comments stop the bundler from tracing (copying) the whole
  // project into the server build because of this runtime path.
  const FILE = path.resolve(
    /*turbopackIgnore: true*/ process.env.BLESSINGS_FILE ||
      path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "blessings.json"),
  );

  async function readAll(): Promise<StoredBlessing[]> {
    try {
      return parseList(await readFile(FILE, "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  }

  return {
    readAll,
    async append(entry) {
      await serialized(async () => {
        const all = await readAll();
        all.push(entry);
        // Temp file then rename, so a crash never leaves half a file.
        await mkdir(path.dirname(FILE), { recursive: true });
        const temp = `${FILE}.${process.pid}.tmp`;
        await writeFile(temp, `${JSON.stringify(all, null, 2)}\n`, "utf8");
        await rename(temp, FILE);
      });
    },
  };
}

/**
 * File writes run one at a time, so two guests posting together cannot
 * overwrite each other. Parked on `globalThis` so hot reloads share it.
 */
const globalForStore = globalThis as typeof globalThis & { _blessingsQueue?: Promise<unknown> };

function serialized<T>(task: () => Promise<T>): Promise<T> {
  const run = (globalForStore._blessingsQueue ?? Promise.resolve()).then(task, task);
  globalForStore._blessingsQueue = run.catch(() => undefined);
  return run;
}

/* ------------------------------------------------------------------ Choice */

function store(): Store {
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return blobStore();
  if (process.env.VERCEL) {
    // Fail loudly in the logs instead of silently losing every blessing.
    throw new Error(
      "No Blob store connected. Vercel's disk is read-only, so the Blessings Wall needs Vercel Blob: Vercel → Storage → Create → Blob, connect it to this project, then redeploy.",
    );
  }
  return fileStore();
}

/** Newest first. */
export async function listBlessings(limit = 200): Promise<Blessing[]> {
  return (await store().readAll())
    .slice(-limit)
    .reverse()
    .map(({ id, name, message, createdAt }) => ({ id, name, message, createdAt }));
}

export async function addBlessing(
  name: string,
  message: string,
  clientKey: string,
): Promise<Blessing> {
  const blessing: Blessing = { id: randomUUID(), name, message, createdAt: new Date().toISOString() };
  await store().append({ ...blessing, clientKey });
  return blessing;
}

/** Allows `limit` blessings per `windowSeconds` from one visitor key. */
export async function allowPost(clientKey: string, limit = 5, windowSeconds = 600): Promise<boolean> {
  const since = Date.now() - windowSeconds * 1000;
  const recent = (await store().readAll()).filter(
    (entry) => entry.clientKey === clientKey && Date.parse(entry.createdAt) >= since,
  ).length;
  return recent < limit;
}
