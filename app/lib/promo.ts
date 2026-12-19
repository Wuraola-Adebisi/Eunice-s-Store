import { readKey } from "./content-store";

/** The big promotional banner on the homepage (and optionally the shop page). Edited in Admin > Promo banner. */
export type Promo = {
  enabled: boolean;
  /** Small line above the headline, for example "This weekend only". */
  eyebrow: string;
  title: string;
  text: string;
  button: string;
  /** Where the button goes, for example /shop or /shop/lug-sole-mules. */
  link: string;
  /** Optional picture, GIF or video. Empty shows a colour block with the store's sparkle. */
  media: string;
  /** Show the whole picture (designed graphics) or fill the frame. */
  fit: "fill" | "whole";
  theme: "brand" | "accent" | "deep";
  /** Lagos date and time the offer ends, for example 2026-12-31T23:59. Empty means no end. The banner hides itself after. */
  endsAt: string;
  countdown: boolean;
  onShop: boolean;
};

export const defaultPromo: Promo = {
  enabled: true,
  eyebrow: "On us",
  title: "Free delivery on every order",
  text: "To your door or a park near you, anywhere in Nigeria. Pick what you love and we handle the rest.",
  button: "Find yours",
  link: "/shop",
  media: "",
  fit: "fill",
  theme: "brand",
  endsAt: "",
  countdown: true,
  onShop: true,
};

/** A Lagos local date and time (no zone) as a real moment. Lagos is UTC+1 all year. */
export const lagosMoment = (local: string) => (local ? new Date(`${local.length === 16 ? `${local}:00` : local}+01:00`) : null);

export async function getPromo(): Promise<Promo> {
  const saved = await readKey<Partial<Promo>>("promo");
  return { ...defaultPromo, ...(saved ?? {}) };
}

/** True while the banner should show: switched on, has a headline, and its end time (if any) has not passed. */
export function promoLive(promo: Promo, now = new Date()) {
  if (!promo.enabled || !promo.title.trim()) return false;
  const end = lagosMoment(promo.endsAt);
  return !end || Number.isNaN(end.getTime()) || end > now;
}
