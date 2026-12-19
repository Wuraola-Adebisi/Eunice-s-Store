import { analyticsAllowed } from "./consent";

type Gtag = (command: string, ...args: unknown[]) => void;
declare global { interface Window { gtag?: Gtag; dataLayer?: unknown[] } }

export type GaItem = { item_id: string; item_name?: string; price?: number; quantity?: number; item_variant?: string };

/**
 * Sends one Google Analytics 4 event. Does nothing until a measurement ID is saved in Admin > Settings
 * and the visitor has allowed analytics cookies. Amounts are in naira.
 */
export function gaEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.gtag || !analyticsAllowed()) return;
  window.gtag("event", name, params);
}

/** Naira from kobo, for GA amounts. */
export const naira = (kobo: number) => Math.round(kobo) / 100;

/** Option choices as one short line, for example "Size: 41, Colour: Tan". */
export const variantOf = (options?: Record<string, string>) => {
  const text = Object.entries(options ?? {}).map(([k, v]) => `${k}: ${v}`).join(", ");
  return text || undefined;
};
