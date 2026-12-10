import { NextResponse } from "next/server";
import { getDb } from "./db";

let ready: Promise<unknown> | null = null;

function ensureTable() {
  ready ??= getDb().prepare("CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, reset_at INTEGER NOT NULL)").run().catch((error) => { ready = null; throw error; });
  return ready;
}

/**
 * Counts requests per visitor and route in a fixed window and answers 429 once the limit is passed.
 * Returns null when the request may go on. If the database is unreachable it lets the request through,
 * so a limiter fault can never stop a sale.
 */
export async function rateLimit(request: Request, route: string, max: number, windowSeconds: number): Promise<NextResponse | null> {
  try {
    await ensureTable();
    const ip = request.headers.get("cf-connecting-ip") ?? "local";
    const now = Math.floor(Date.now() / 1000);
    const row = await getDb()
      .prepare(
        `INSERT INTO rate_limits (key, count, reset_at) VALUES (?1, 1, ?2 + ?3)
         ON CONFLICT(key) DO UPDATE SET
           count = CASE WHEN reset_at <= ?2 THEN 1 ELSE count + 1 END,
           reset_at = CASE WHEN reset_at <= ?2 THEN ?2 + ?3 ELSE reset_at END
         RETURNING count`,
      )
      .bind(`${route}:${ip}`, now, windowSeconds)
      .first<{ count: number }>();
    if (Math.random() < 0.02) await getDb().prepare("DELETE FROM rate_limits WHERE reset_at <= ?1").bind(now).run();
    if (row && row.count > max) return NextResponse.json({ error: "Too many attempts. Please wait a few minutes and try again." }, { status: 429, headers: { "Retry-After": String(windowSeconds) } });
  } catch (error) {
    console.error("Rate limiter unavailable", error);
  }
  return null;
}
