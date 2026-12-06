import type { PricedLine } from "../lib/pricing";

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
    const every = product.freeUnitEvery ?? 0;
    if (every > 1) consider(every - (quantity % every), `Add ${every - (quantity % every)} more ${name} and one is free.`);
    const del = product.freeDeliveryMinUnits ?? 0;
    if (del > 0) consider(del - quantity, `Add ${del - quantity} more ${name} for free delivery.`);
    const gift = product.giftMinUnits ?? 0;
    if (gift > 0) consider(gift - quantity, `Add ${gift - quantity} more ${name} for a free gift.`);
  }
  return (best as { text: string } | null)?.text ?? "";
}

export default function OfferNudge({ text }: { text: string }) {
  if (!text) return null;
  return <p className="offer-nudge" role="status">{text}</p>;
}
