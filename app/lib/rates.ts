import { readKey, writeKey } from "./content-store";

const SOURCE = "https://open.er-api.com/v6/latest/NGN";
const DAY = 24 * 3600 * 1000;
const RETRY = 3600 * 1000;
type Stored = { at: number; tried: number; perUnit: Record<string, number> };

/** Naira per one unit of each currency, refreshed from a free daily feed. Never throws: on any failure the last saved rates are used. */
export async function liveRates(): Promise<Record<string, number>> {
  const saved = await readKey<Stored>("rates");
  const now = Date.now();
  if (saved && (now - saved.at < DAY || now - saved.tried < RETRY)) return saved.perUnit;
  try {
    const response = await fetch(SOURCE, { signal: AbortSignal.timeout(2500) });
    const body = (await response.json()) as { result?: string; rates?: Record<string, number> };
    if (body.result !== "success" || !body.rates) throw new Error("bad response");
    const perUnit: Record<string, number> = {};
    for (const [code, perNaira] of Object.entries(body.rates)) if (code !== "NGN" && perNaira > 0 && perNaira < 1e6) perUnit[code] = 1 / perNaira;
    await writeKey("rates", { at: now, tried: now, perUnit } satisfies Stored);
    return perUnit;
  } catch {
    await writeKey("rates", { at: saved?.at ?? 0, tried: now, perUnit: saved?.perUnit ?? {} } satisfies Stored).catch(() => {});
    return saved?.perUnit ?? {};
  }
}
