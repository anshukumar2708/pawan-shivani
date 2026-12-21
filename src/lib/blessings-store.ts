import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Storage for the Blessings Wall: a JSON file on the server's disk. Server-only.
 *
 * Every blessing is kept in `data/blessings.json` (override the location with
 * `BLESSINGS_FILE`). The file is created on the first blessing if it is
 * missing, and can be opened, edited or cleared by hand - it is plain JSON.
 *
 * This needs a server with a writable, lasting disk: `next dev`, or
 * `next start` on your own machine or a VPS. Serverless hosts such as Vercel
 * have a read-only filesystem, so blessings cannot be saved there.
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

// The ignore comments stop the bundler from tracing (copying) the whole
// project into the server build because of this runtime path.
const FILE = path.resolve(
  /*turbopackIgnore: true*/ process.env.BLESSINGS_FILE ||
    path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "blessings.json"),
);

/** Oldest first, as stored. A missing file means no blessings yet. */
async function readAll(): Promise<StoredBlessing[]> {
  try {
    const parsed: unknown = JSON.parse(await readFile(FILE, "utf8"));
    return Array.isArray(parsed) ? (parsed as StoredBlessing[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

/**
 * Writes go to a temporary file that then replaces the real one, so a crash
 * mid-write can never leave half a file behind.
 */
async function writeAll(blessings: StoredBlessing[]): Promise<void> {
  await mkdir(path.dirname(FILE), { recursive: true });
  const temp = `${FILE}.${process.pid}.tmp`;
  await writeFile(temp, `${JSON.stringify(blessings, null, 2)}\n`, "utf8");
  await rename(temp, FILE);
}

/**
 * Writes run one at a time, so two guests posting together cannot overwrite
 * each other's blessing. Parked on `globalThis` so hot reloads in development
 * keep sharing one queue.
 */
const globalForStore = globalThis as typeof globalThis & { _blessingsQueue?: Promise<unknown> };

function serialized<T>(task: () => Promise<T>): Promise<T> {
  const run = (globalForStore._blessingsQueue ?? Promise.resolve()).then(task, task);
  // Keep the queue alive after a failure; the caller still sees the error.
  globalForStore._blessingsQueue = run.catch(() => undefined);
  return run;
}

/** Newest first. */
export async function listBlessings(limit = 200): Promise<Blessing[]> {
  const all = await readAll();
  return all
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
  await serialized(async () => {
    const all = await readAll();
    all.push({ ...blessing, clientKey });
    await writeAll(all);
  });
  return blessing;
}

/** Allows `limit` blessings per `windowSeconds` from one visitor key. */
export async function allowPost(clientKey: string, limit = 5, windowSeconds = 600): Promise<boolean> {
  const since = Date.now() - windowSeconds * 1000;
  const recent = (await readAll()).filter(
    (entry) => entry.clientKey === clientKey && Date.parse(entry.createdAt) >= since,
  ).length;
  return recent < limit;
}
