import { packAt, packList, packSavingKobo } from "./offers";
import type { StoreProduct } from "./products";
import type { StoreSettings } from "./settings";

export type PriceLineInput = { product: StoreProduct; quantity: number; options?: Record<string, string> };
export type DeliveryChoice = { type: "home" | "park" };

export type PricedLine = {
  product: StoreProduct;
  quantity: number;
  options: Record<string, string>;
  freeUnits: number;
  paidUnits: number;
  /** Price before any free units. */
  fullKobo: number;
  /** What the buyer pays for this line. */
  totalKobo: number;
};

export type DiscountKind = "percent" | "fixed";
/** A discount code the buyer entered, after it has been checked. Percent is 1 to 100, fixed is kobo. */
export type AppliedDiscount = { code: string; kind: DiscountKind; value: number; minSubtotalKobo: number };

/** How much a code takes off a subtotal. Zero when the order is below the code's minimum. */
function discountAmount(subtotalKobo: number, discount?: AppliedDiscount | null) {
  if (!discount || subtotalKobo <= 0 || subtotalKobo < discount.minSubtotalKobo) return 0;
  const raw = discount.kind === "percent" ? Math.round((subtotalKobo * Math.min(Math.max(discount.value, 0), 100)) / 100) : discount.value;
  return Math.min(Math.max(raw, 0), subtotalKobo);
}

export type Gift = { productId: string; productName: string; name: string; image?: string; worthKobo?: number };

export type PricedCart = {
  lines: PricedLine[];
  units: number;
  subtotalKobo: number;
  savingsKobo: number;
  discountKobo: number;
  discountCode: string | null;
  deliveryFeeKobo: number;
  deliveryWasKobo: number;
  freeDelivery: boolean;
  totalKobo: number;
  gifts: Gift[];
};

type PerkProduct = Pick<StoreProduct, "bundleMinUnits" | "bundleSaveKobo" | "freeDeliveryMinUnits" | "giftMinUnits" | "packs"> & { priceKobo?: number };

/**
 * What this many of one product unlocks. With packs, the order gets the offers of the biggest pack it reaches,
 * and that pack's saving comes off for every full pack (six of a three-pack saves twice).
 * Without packs, the older "buy this many" fields decide.
 */
export function perksAt(quantity: number, product: PerkProduct): { savingKobo: number; freeDelivery: boolean; gift: boolean } {
  const packs = packList(product);
  if (packs) {
    const pack = packAt(packs, quantity);
    if (!pack) return { savingKobo: 0, freeDelivery: false, gift: false };
    return { savingKobo: packSavingKobo(pack, product.priceKobo ?? 0) * Math.floor(quantity / pack.units), freeDelivery: pack.freeDelivery === true, gift: pack.gift === true };
  }
  const set = product.bundleMinUnits ?? 0;
  const save = product.bundleSaveKobo ?? 0;
  const del = product.freeDeliveryMinUnits ?? 0;
  const gift = product.giftMinUnits ?? 0;
  return { savingKobo: set > 1 && save > 0 ? Math.floor(quantity / set) * save : 0, freeDelivery: del > 0 && quantity >= del, gift: gift > 0 && quantity >= gift };
}

/** What the buyer saves on a product at this quantity. */
export function bundleSavingFor(quantity: number, product: PerkProduct) {
  return perksAt(quantity, product).savingKobo;
}

export function freeUnitsFor(quantity: number, product: Pick<StoreProduct, "freeUnitEvery">) {
  const every = product.freeUnitEvery ?? 0;
  return every > 1 ? Math.floor(quantity / every) : 0;
}

export function priceCart(
  input: PriceLineInput[],
  settings: StoreSettings,
  delivery: DeliveryChoice,
  giftFor: (product: StoreProduct) => { name: string; image?: string; worthKobo?: number } | undefined = () => undefined,
  discount?: AppliedDiscount | null,
): PricedCart {
  // Each product's offers are worked out across all of its lines, so mixed sizes still count together.
  const totals = new Map<string, { product: StoreProduct; quantity: number }>();
  for (const line of input) {
    const entry = totals.get(line.product.id) ?? { product: line.product, quantity: 0 };
    entry.quantity += line.quantity;
    totals.set(line.product.id, entry);
  }
  const freeLeft = new Map<string, number>();
  for (const [id, entry] of totals) freeLeft.set(id, freeUnitsFor(entry.quantity, entry.product));
  // A bundle saving is shared out over a product's lines, so it is never taken off more than the lines cost.
  const savingLeft = new Map<string, number>();
  for (const [id, entry] of totals) savingLeft.set(id, bundleSavingFor(entry.quantity, entry.product));
  const lines: PricedLine[] = input.map(({ product, quantity, options }) => {
    const freeUnits = Math.min(quantity, freeLeft.get(product.id) ?? 0);
    freeLeft.set(product.id, (freeLeft.get(product.id) ?? 0) - freeUnits);
    const paidUnits = quantity - freeUnits;
    const before = product.priceKobo * paidUnits;
    const bundle = Math.min(before, savingLeft.get(product.id) ?? 0);
    savingLeft.set(product.id, (savingLeft.get(product.id) ?? 0) - bundle);
    return { product, quantity, options: options ?? {}, freeUnits, paidUnits, fullKobo: product.priceKobo * quantity, totalKobo: before - bundle };
  });
  const units = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotalKobo = lines.reduce((sum, line) => sum + line.totalKobo, 0);
  const savingsKobo = lines.reduce((sum, line) => sum + (line.fullKobo - line.totalKobo), 0);
  const deliveryWasKobo = delivery.type === "park" ? settings.parkPickupFeeKobo : settings.homeDeliveryFeeKobo;
  const freeDelivery = settings.freeDelivery === true || Array.from(totals.values()).some(({ product, quantity }) => perksAt(quantity, product).freeDelivery);
  const deliveryFeeKobo = freeDelivery ? 0 : deliveryWasKobo;
  const gifts: Gift[] = Array.from(totals.values()).flatMap(({ product, quantity }) => {
    if (!perksAt(quantity, product).gift) return [];
    const gift = giftFor(product);
    return gift ? [{ productId: product.id, productName: product.name, ...gift }] : [];
  });
  const discountKobo = discountAmount(subtotalKobo, discount);
  return { lines, units, subtotalKobo, savingsKobo, discountKobo, discountCode: discountKobo > 0 ? discount!.code : null, deliveryFeeKobo, deliveryWasKobo, freeDelivery, totalKobo: subtotalKobo - discountKobo + deliveryFeeKobo, gifts };
}

export function nairaString(kobo: number) {
  return (kobo / 100).toFixed(2);
}

function optionsKey(options?: Record<string, string>) {
  return Object.keys(options ?? {}).sort().map((key) => `${key}=${options![key]}`).join(";");
}

export function lineKey(productId: string, options?: Record<string, string>) {
  return `${productId}|${optionsKey(options)}`;
}
