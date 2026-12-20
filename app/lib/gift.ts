import { formatPrice } from "./products";

export type GiftInfo = { name: string; image?: string; worthKobo?: number };

/** The gift as shoppers read it, with its naira value when one is set: "Box of 30 storage bags worth ₦6,000". */
export function giftLabel(gift?: GiftInfo | null): string | undefined {
  const name = gift?.name?.trim();
  if (!name) return undefined;
  return gift?.worthKobo && gift.worthKobo > 0 ? `${name} worth ${formatPrice(gift.worthKobo)}` : name;
}

/** Lower-case only the first letter, so brand names inside the gift name keep their capitals: "Free box of 30 Dr Isla bags". */
export function lowerFirst(text: string): string {
  return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}
