import type { StoreProduct } from "./products";
import type { Park, StoreSettings } from "./settings";

export type PriceLineInput = { product: StoreProduct; quantity: number; options?: Record<string, string> };
export type DeliveryChoice = { type: "home" | "park"; parkId?: string };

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

export type Gift = { productId: string; productName: string; name: string; image?: string };

export type PricedCart = {
  lines: PricedLine[];
  units: number;
  subtotalKobo: number;
  savingsKobo: number;
  deliveryFeeKobo: number;
  deliveryWasKobo: number;
  freeDelivery: boolean;
  totalKobo: number;
  gifts: Gift[];
  park?: Park;
};

/** What the buyer saves on a product when they buy a full set (for example 2) or more of it. */
export function bundleSavingFor(quantity: number, product: Pick<StoreProduct, "bundleMinUnits" | "bundleSaveKobo">) {
  const set = product.bundleMinUnits ?? 0;
  const save = product.bundleSaveKobo ?? 0;
  return set > 1 && save > 0 ? Math.floor(quantity / set) * save : 0;
}

export function freeUnitsFor(quantity: number, product: Pick<StoreProduct, "freeUnitEvery">) {
  const every = product.freeUnitEvery ?? 0;
  return every > 1 ? Math.floor(quantity / every) : 0;
}

export function priceCart(
  input: PriceLineInput[],
  settings: StoreSettings,
  delivery: DeliveryChoice,
  giftFor: (product: StoreProduct) => { name: string; image?: string } | undefined = () => undefined,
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
  const park = delivery.type === "park" ? settings.parks.find((item) => item.id === delivery.parkId) : undefined;
  const deliveryWasKobo = delivery.type === "park" ? park?.feeKobo ?? 0 : settings.homeDeliveryFeeKobo;
  const freeDelivery = Array.from(totals.values()).some(({ product, quantity }) => (product.freeDeliveryMinUnits ?? 0) > 0 && quantity >= (product.freeDeliveryMinUnits as number));
  const deliveryFeeKobo = freeDelivery ? 0 : deliveryWasKobo;
  const gifts: Gift[] = Array.from(totals.values()).flatMap(({ product, quantity }) => {
    if (!product.giftMinUnits || quantity < product.giftMinUnits) return [];
    const gift = giftFor(product);
    return gift ? [{ productId: product.id, productName: product.name, ...gift }] : [];
  });
  return { lines, units, subtotalKobo, savingsKobo, deliveryFeeKobo, deliveryWasKobo, freeDelivery, totalKobo: subtotalKobo + deliveryFeeKobo, gifts, park };
}

export function nairaString(kobo: number) {
  return (kobo / 100).toFixed(2);
}

export function optionsKey(options?: Record<string, string>) {
  return Object.keys(options ?? {}).sort().map((key) => `${key}=${options![key]}`).join(";");
}

export function lineKey(productId: string, options?: Record<string, string>) {
  return `${productId}|${optionsKey(options)}`;
}
