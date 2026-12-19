import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Minimal shapes of the Cloudflare bindings this app uses, so no extra type package is needed. */
interface D1Statement { bind(...values: unknown[]): D1Statement; first<T = unknown>(column?: string): Promise<T | null>; all<T = unknown>(): Promise<{ results: T[] }>; run(): Promise<{ meta?: { changes?: number } }> }
export interface D1Database { prepare(query: string): D1Statement; batch(statements: D1Statement[]): Promise<unknown[]> }
export interface R2Bucket {
  put(key: string, value: ArrayBuffer | ReadableStream | string, options?: { httpMetadata?: { contentType?: string; cacheControl?: string } }): Promise<unknown>;
  /** `range` asks for part of the file, which phones do when playing videos. `size` is always the whole file's size. */
  get(key: string, options?: { range?: { offset: number; length?: number } | { suffix: number } }): Promise<{ body: ReadableStream; httpEtag: string; size: number; httpMetadata?: { contentType?: string } } | null>;
}

type Bindings = { DB?: D1Database; MEDIA?: R2Bucket } & Record<string, unknown>;

/** Cloudflare bindings (D1, R2) and secrets. Throws a clear error when they are missing. */
export function getEnv(): Bindings {
  try {
    return getCloudflareContext().env as unknown as Bindings;
  } catch {
    return {};
  }
}

export function getDb(): D1Database {
  const db = getEnv().DB;
  if (!db) throw new Error("The D1 database binding (DB) is not available. Check wrangler.jsonc and run the migrations.");
  return db;
}

export function getMedia(): R2Bucket | undefined {
  return getEnv().MEDIA;
}

/** Read a setting from Cloudflare secrets first, then process.env. */
export function secret(name: string): string {
  const fromEnv = getEnv()[name];
  if (typeof fromEnv === "string" && fromEnv) return fromEnv;
  return process.env[name] ?? "";
}

export const nowIso = () => new Date().toISOString();
