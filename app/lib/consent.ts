export const CONSENT_KEY = "eunices-store-cookie-preferences";
export const CONSENT_EVENT = "cookie-preferences-saved";

/** True once the visitor has allowed marketing cookies. */
export function marketingAllowed(): boolean {
  try { return Boolean(JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "{}").marketing); } catch { return false; }
}

/** True once the visitor has allowed analytics cookies. */
export function analyticsAllowed(): boolean {
  try { return Boolean(JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "{}").analytics); } catch { return false; }
}
