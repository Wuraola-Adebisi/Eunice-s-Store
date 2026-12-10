import { getDb, nowIso } from "./db";

/** Reads one JSON value from the content table. Returns null when missing or unreadable. */
export async function readKey<T>(key: string): Promise<T | null> {
  try {
    const row = await getDb().prepare("SELECT value FROM content WHERE key = ?").bind(key).first<{ value: string }>();
    return row ? (JSON.parse(row.value) as T) : null;
  } catch {
    return null;
  }
}

export async function writeKey(key: string, value: unknown) {
  await getDb()
    .prepare("INSERT INTO content (key, value, updated_at) VALUES (?1, ?2, ?3) ON CONFLICT(key) DO UPDATE SET value = ?2, updated_at = ?3")
    .bind(key, JSON.stringify(value), nowIso())
    .run();
}

export async function deleteKey(key: string) {
  await getDb().prepare("DELETE FROM content WHERE key = ?").bind(key).run();
}
