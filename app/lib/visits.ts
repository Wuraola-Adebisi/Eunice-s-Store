import { getDb } from "./db";

export type VisitKind = "view" | "add" | "checkout";
export type VisitRow = { day: string; productId: string; kind: VisitKind; source: string; count: number };

const lagosDay = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
const BOTS = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|headless|lighthouse|monitor|curl|wget|python|axios/i;

export const isBot = (userAgent: string | null) => !userAgent || BOTS.test(userAgent);
export const cleanSource = (value: unknown) => (typeof value === "string" ? value.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 40) : "") || "direct";

/** Adds to today's count. Quietly does nothing if the table is not there yet. */
export async function addVisit(kind: VisitKind, productId: string, source: string, by = 1) {
  await getDb().prepare(
    "INSERT INTO visits (day, product_id, kind, source, count) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(day, product_id, kind, source) DO UPDATE SET count = count + ?5",
  ).bind(lagosDay(), productId, kind, source, by).run();
}

/** Daily counts from the last 400 days, for Insights. */
export async function listVisits(): Promise<VisitRow[]> {
  const since = new Date(Date.now() - 400 * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
  const { results } = await getDb().prepare("SELECT day, product_id, kind, source, count FROM visits WHERE day >= ? ORDER BY day").bind(since).all<Record<string, unknown>>();
  return results.map((r) => ({ day: r.day as string, productId: r.product_id as string, kind: r.kind as VisitKind, source: r.source as string, count: r.count as number }));
}
