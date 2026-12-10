import { marketingAllowed } from "./consent";

type Fbq = (command: string, ...args: unknown[]) => void;
declare global { interface Window { fbq?: Fbq } }

/** Sends a standard Meta Pixel event. Does nothing until a pixel is set up and the visitor allows marketing cookies. */
export function pixelEvent(name: string, params?: Record<string, unknown>, eventId?: string) {
  if (typeof window === "undefined" || !window.fbq || !marketingAllowed()) return;
  window.fbq("track", name, params ?? {}, eventId ? { eventID: eventId } : undefined);
}

/** Naira amount for pixel events. */
export const pixelValue = (kobo: number) => Math.round(kobo) / 100;

const cookie = (name: string) => document.cookie.split("; ").find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1);

/** What the server needs to match this buyer to an ad click. Empty unless marketing cookies are allowed. */
export function trackingInfo() {
  if (typeof document === "undefined" || !marketingAllowed()) return { marketing: false };
  return { marketing: true, fbp: cookie("_fbp"), fbc: cookie("_fbc") };
}
