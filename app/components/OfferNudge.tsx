import type { PricedLine } from "../lib/pricing";
import { packList } from "../lib/offers";
import { perksAt } from "../lib/pricing";
import { formatPrice } from "../lib/products";
import { PriceText } from "./Price";
import { giftLabel } from "../lib/gift";

/** One short line about the closest offer the buyer has not unlocked yet. */
export function nudgeText(lines: PricedLine[]) {
  const totals = new Map<string, { name: string; product: PricedLine["product"]; quantity: number }>();
  for (const line of lines) {
    const entry = totals.get(line.product.id) ?? { name: line.product.name, product: line.product, quantity: 0 };
    entry.quantity += line.quantity;
    totals.set(line.product.id, entry);
  }
  let best: { gap: number; text: string } | null = null;
  const consider = (gap: number, text: string) => { if (gap > 0 && (!best || gap < best.gap)) best = { gap, text }; };
  for (const { name, product, quantity } of totals.values()) {
    const packs = packList(product);
    if (packs) {
      // The next pack up, and the first thing it adds that this quantity does not have yet.
      const next = packs.find((pack) => pack.units > quantity);
      if (!next) continue;
      const now = perksAt(quantity, product);
      const then = perksAt(next.units, product);
      const gap = next.units - quantity;
      const giftName = giftLabel((product as { landing?: { gift?: { name: string; worthKobo?: number } } }).landing?.gift);
      const newGift = then.gift && !now.gift ? (giftName ? `a free ${giftName.charAt(0).toLowerCase()}${giftName.slice(1)}` : "a free gift") : "";
      if (then.savingKobo > now.savingKobo) consider(gap, `Add ${gap} more ${name} and save ${formatPrice(then.savingKobo)}${newGift ? `, plus ${newGift}` : ""}.`);
      else if (newGift) consider(gap, `Add ${gap} more ${name} for ${newGift}.`);
      else if (then.freeDelivery && !now.freeDelivery) consider(gap, `Add ${gap} more ${name} for free delivery.`);
      continue;
    }
    const set = product.bundleMinUnits ?? 0;
    if (set > 1 && (product.bundleSaveKobo ?? 0) > 0) {
      const gap = set - (quantity % set);
      consider(gap, `Add ${gap} more ${name} and save ${formatPrice(product.bundleSaveKobo as number)}.`);
    }
    const every = product.freeUnitEvery ?? 0;
    if (every > 1) consider(every - (quantity % every), `Add ${every - (quantity % every)} more ${name} and one is free.`);
    const del = product.freeDeliveryMinUnits ?? 0;
    if (del > 1) consider(del - quantity, `Add ${del - quantity} more ${name} for free delivery.`);
    const gift = product.giftMinUnits ?? 0;
    if (gift > 1) consider(gift - quantity, `Add ${gift - quantity} more ${name} for a free gift.`);
  }
  return (best as { text: string } | null)?.text ?? "";
}

export default function OfferNudge({ text }: { text: string }) {
  if (!text) return null;
  return <p className="offer-nudge" role="status"><PriceText text={text}/></p>;
}
