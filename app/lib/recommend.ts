/** The few product fields recommendations need, so it works for server records and client products alike. */
type Recommendable = { id: string; category: string; priceKobo: number; availability?: string; isBestseller?: boolean; isFeatured?: boolean; isNew?: boolean; published?: boolean; noPromo?: boolean };

/**
 * Picks products to suggest. Products in the same category as `like` come first, then bestsellers, featured and new ones.
 * Sold-out products and anything in `exclude` are left out. Order is stable, so the server and the browser agree.
 */
export function recommend<T extends Recommendable>(products: T[], { like = [], exclude = [], limit = 4 }: { like?: T[]; exclude?: string[]; limit?: number } = {}): T[] {
  const skip = new Set([...exclude, ...like.map((p) => p.id)]);
  const categories = new Set(like.map((p) => p.category.toLowerCase()));
  const score = (p: T) => (categories.has(p.category.toLowerCase()) ? 4 : 0) + (p.isBestseller ? 2 : 0) + (p.isFeatured ? 1 : 0) + (p.isNew ? 0.5 : 0);
  return products
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => !skip.has(p.id) && p.published !== false && !p.noPromo && p.availability !== "outOfStock")
    .sort((a, b) => score(b.p) - score(a.p) || a.i - b.i)
    .slice(0, limit)
    .map(({ p }) => p);
}

const RECENT_KEY = "stall-recent";

/** Product ids this shopper looked at, most recent first. Kept on their phone only. */
export function recentIds(): string[] {
  try { const v = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 12) : []; } catch { return []; }
}

export function rememberView(id: string) {
  try { localStorage.setItem(RECENT_KEY, JSON.stringify([id, ...recentIds().filter((x) => x !== id)].slice(0, 12))); } catch { /* storage blocked */ }
}
