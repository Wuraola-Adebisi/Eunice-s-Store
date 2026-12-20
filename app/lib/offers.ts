import { formatPrice, type PackOffer, type StoreProduct } from "./products";
import { lowerFirst } from "./gift";

type OfferKind = "free-unit" | "delivery" | "gift" | "bundle";
export type Offer = { kind: OfferKind; units: number; title: string; short: string };

type OfferProduct = Pick<StoreProduct, "freeUnitEvery" | "freeDeliveryMinUnits" | "giftMinUnits" | "bundleMinUnits" | "bundleSaveKobo" | "packs">;

/** The product's packs, cleaned and smallest first, or null when it still uses the older "buy this many" fields. */
export function packList(product: Pick<StoreProduct, "packs">): PackOffer[] | null {
  if (!Array.isArray(product.packs)) return null;
  const seen = new Set<number>();
  const list: PackOffer[] = [];
  for (const pack of product.packs) {
    const units = Math.floor(Number(pack?.units));
    if (!Number.isFinite(units) || units < 1 || units > 99 || seen.has(units)) continue;
    seen.add(units);
    const percent = Math.min(90, Math.max(0, Math.round(Number(pack.savePercent) || 0)));
    list.push({ units, freeDelivery: pack.freeDelivery === true, gift: pack.gift === true, saveKobo: Math.max(0, Math.floor(Number(pack.saveKobo) || 0)), ...(percent > 0 ? { savePercent: percent } : {}) });
  }
  return list.sort((a, b) => a.units - b.units);
}

/** Money off one full pack. A percentage is worked out on the pack's full price and rounded to the nearest naira. */
export function packSavingKobo(pack: PackOffer, priceKobo: number): number {
  if (pack.savePercent) return Math.round((priceKobo * pack.units * pack.savePercent) / 100 / 100) * 100;
  return pack.saveKobo ?? 0;
}

/** The biggest pack this quantity reaches. Its offers are the ones the order gets. */
export function packAt(packs: PackOffer[], quantity: number): PackOffer | null {
  let reached: PackOffer | null = null;
  for (const pack of packs) if (pack.units <= quantity) reached = pack;
  return reached;
}

/** Turns the older "buy this many" fields into packs, so the admin can show them in the new layout. */
export function packsFromLegacy(product: OfferProduct): PackOffer[] {
  const legacy = { ...product, packs: undefined };
  const del = legacy.freeDeliveryMinUnits ?? 0;
  const gift = legacy.giftMinUnits ?? 0;
  const set = legacy.bundleMinUnits ?? 0;
  const save = legacy.bundleSaveKobo ?? 0;
  return packSizes(legacy, "gift").map((units) => ({
    units,
    freeDelivery: del > 0 && units >= del,
    gift: gift > 0 && units >= gift,
    saveKobo: set > 1 && save > 0 ? Math.floor(units / set) * save : 0,
  }));
}

/** The offers this product runs, in the order they are shown. Free delivery always comes first. */
export function offersOf(product: OfferProduct, giftName?: string, freeDeliveryEverywhere = false): Offer[] {
  const packs = packList(product);
  if (packs) return packOffersOf(product, packs, giftName, freeDeliveryEverywhere);
  const list: Offer[] = [];
  const del = freeDeliveryEverywhere ? 1 : product.freeDeliveryMinUnits ?? 0;
  if (del > 0) list.push({ kind: "delivery", units: del, title: "Free delivery", short: del === 1 ? "Free delivery" : `Buy ${del}, get free delivery` });
  const bundle = product.bundleMinUnits ?? 0;
  const save = product.bundleSaveKobo ?? 0;
  if (bundle > 1 && save > 0) list.push({ kind: "bundle", units: bundle, title: `Buy ${bundle}, save ${formatPrice(save)}`, short: `Buy ${bundle}, save ${formatPrice(save)}` });
  const every = product.freeUnitEvery ?? 0;
  if (every > 1) list.push({ kind: "free-unit", units: every, title: `Buy ${every - 1}, get 1 free`, short: `Buy ${every - 1}, get 1 free` });
  const gift = product.giftMinUnits ?? 0;
  if (gift > 0 && giftName) list.push({ kind: "gift", units: gift, title: "A free gift", short: gift === 1 ? `Free ${lowerFirst(giftName)}` : `Buy ${gift}, get a free ${lowerFirst(giftName)}` });
  return list;
}

function packOffersOf(product: OfferProduct, packs: PackOffer[], giftName?: string, freeDeliveryEverywhere = false): Offer[] {
  const list: Offer[] = [];
  const del = freeDeliveryEverywhere ? 1 : packs.find((pack) => pack.freeDelivery)?.units ?? 0;
  if (del > 0) list.push({ kind: "delivery", units: del, title: "Free delivery", short: del === 1 ? "Free delivery" : `Buy ${del}, get free delivery` });
  for (const pack of packs) {
    if (!pack.saveKobo && !pack.savePercent) continue;
    const amount = pack.savePercent ? `${pack.savePercent}%` : formatPrice(pack.saveKobo ?? 0);
    const text = pack.units === 1 ? `Save ${amount}` : `Buy ${pack.units}, save ${amount}`;
    list.push({ kind: "bundle", units: pack.units, title: text, short: text });
  }
  const every = product.freeUnitEvery ?? 0;
  if (every > 1) list.push({ kind: "free-unit", units: every, title: `Buy ${every - 1}, get 1 free`, short: `Buy ${every - 1}, get 1 free` });
  const gift = packs.find((pack) => pack.gift)?.units ?? 0;
  if (gift > 0 && giftName) list.push({ kind: "gift", units: gift, title: "A free gift", short: gift === 1 ? `Free ${lowerFirst(giftName)}` : `Buy ${gift}, get a free ${lowerFirst(giftName)}` });
  return list;
}

/** Pack sizes shown on a landing page: the product's own packs, or one unit and then each size that unlocks something more. */
export function packSizes(product: OfferProduct, giftName?: string, freeDeliveryEverywhere = false) {
  const packs = packList(product);
  if (packs) return packs.map((pack) => pack.units).slice(0, 3);
  const sizes = new Set<number>([1]);
  for (const offer of offersOf(product, giftName, freeDeliveryEverywhere)) if (offer.units > 1) sizes.add(offer.units);
  return Array.from(sizes).sort((a, b) => a - b).slice(0, 3);
}
