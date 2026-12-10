import { formatPrice, type StoreProduct } from "./products";

export type OfferKind = "free-unit" | "delivery" | "gift" | "bundle";
export type Offer = { kind: OfferKind; units: number; title: string; short: string };

type OfferProduct = Pick<StoreProduct, "freeUnitEvery" | "freeDeliveryMinUnits" | "giftMinUnits" | "bundleMinUnits" | "bundleSaveKobo">;

/** The offers this product runs, in the order they are shown. Free delivery always comes first. */
export function offersOf(product: OfferProduct, giftName?: string, freeDeliveryEverywhere = false): Offer[] {
  const list: Offer[] = [];
  const del = freeDeliveryEverywhere ? 1 : product.freeDeliveryMinUnits ?? 0;
  if (del > 0) list.push({ kind: "delivery", units: del, title: "Free delivery", short: del === 1 ? "Free delivery" : `Buy ${del}, get free delivery` });
  const bundle = product.bundleMinUnits ?? 0;
  const save = product.bundleSaveKobo ?? 0;
  if (bundle > 1 && save > 0) list.push({ kind: "bundle", units: bundle, title: `Buy ${bundle}, save ${formatPrice(save)}`, short: `Buy ${bundle}, save ${formatPrice(save)}` });
  const every = product.freeUnitEvery ?? 0;
  if (every > 1) list.push({ kind: "free-unit", units: every, title: `Buy ${every - 1}, get 1 free`, short: `Buy ${every - 1}, get 1 free` });
  const gift = product.giftMinUnits ?? 0;
  if (gift > 0 && giftName) list.push({ kind: "gift", units: gift, title: "A free gift", short: gift === 1 ? `Free ${giftName.toLowerCase()}` : `Buy ${gift}, get a free ${giftName.toLowerCase()}` });
  return list;
}

/** Pack sizes shown on a landing page: one unit, then each size that unlocks something more. */
export function packSizes(product: OfferProduct, giftName?: string, freeDeliveryEverywhere = false) {
  const sizes = new Set<number>([1]);
  for (const offer of offersOf(product, giftName, freeDeliveryEverywhere)) if (offer.units > 1) sizes.add(offer.units);
  if (sizes.size === 1) sizes.add(2);
  return Array.from(sizes).sort((a, b) => a - b).slice(0, 3);
}
