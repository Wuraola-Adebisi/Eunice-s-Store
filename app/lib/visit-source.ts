/** Where a visitor came from, worked out in the browser from the link they used. Shared by the site and the admin. */
export type VisitSource = { source: string; medium?: string; campaign?: string; landing?: string };

const KEY = "stall-visit";
const KEEP_DAYS = 30;
const clean = (value: string | null | undefined, max = 40) => (value ?? "").toLowerCase().trim().replace(/[^a-z0-9._ -]/g, "").replace(/\s+/g, "-").slice(0, max);

/** Short names people type in links, turned into one name per place. */
const ALIASES: Record<string, string> = { ig: "instagram", insta: "instagram", fb: "facebook", meta: "facebook", tt: "tiktok", wa: "whatsapp", twitter: "x", "t.co": "x", gg: "google" };
export const normaliseSource = (value: string) => { const v = clean(value); return ALIASES[v] ?? v; };

const LABELS: Record<string, string> = {
  direct: "Typed in or unknown", instagram: "Instagram", facebook: "Facebook", "meta-ads": "Facebook or Instagram link", tiktok: "TikTok", whatsapp: "WhatsApp",
  x: "X (Twitter)", google: "Google", "google-ads": "Google ads", "tiktok-ads": "TikTok ads", email: "Email", newsletter: "Newsletter",
};
export const visitSourceLabel = (source: string | null | undefined) => (!source ? "Not recorded" : LABELS[source] ?? source);

/** Reads the current link and referrer. Returns null for a visit from inside the site. */
function fromThisVisit(): VisitSource | null {
  const params = new URLSearchParams(window.location.search);
  const utm = params.get("utm_source");
  if (utm) return { source: normaliseSource(utm), medium: clean(params.get("utm_medium")) || undefined, campaign: clean(params.get("utm_campaign"), 60) || undefined };
  if (params.get("gclid")) return { source: "google-ads", medium: "paid" };
  if (params.get("ttclid")) return { source: "tiktok-ads", medium: "paid" };
  let host = "";
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\.|^m\.|^l\.|^lm\./, "") : ""; } catch { host = ""; }
  if (host && host === window.location.hostname.replace(/^www\./, "")) return null;
  if (params.get("fbclid")) return { source: host.includes("instagram") ? "instagram" : host.includes("facebook") ? "facebook" : "meta-ads", medium: "click" };
  if (!host) return { source: "direct" };
  const known = ["instagram", "facebook", "tiktok", "whatsapp", "google", "bing", "pinterest", "youtube", "linkedin"].find((name) => host.includes(name));
  if (known) return { source: known, medium: "referral" };
  if (host === "t.co" || host.endsWith("x.com") || host.includes("twitter")) return { source: "x", medium: "referral" };
  return { source: clean(host), medium: "referral" };
}

/**
 * Remembers where this visitor came from, for 30 days. A visit with no clue (typed in, or an app that hides the link)
 * does not replace a known place, so a buyer who first came from an Instagram post and returned later still counts for Instagram.
 */
export function rememberVisit(productId?: string): VisitSource {
  const now = Date.now();
  let saved: (VisitSource & { at: number }) | null = null;
  try { saved = JSON.parse(window.localStorage.getItem(KEY) ?? "null"); } catch { saved = null; }
  if (saved && now - saved.at > KEEP_DAYS * 86_400_000) saved = null;
  const current = fromThisVisit();
  let next = saved;
  if (current && (current.source !== "direct" || !saved)) {
    const same = saved && saved.source === current.source && saved.campaign === current.campaign;
    next = { ...current, landing: productId ?? (same ? saved?.landing : undefined), at: now };
  }
  else if (next && !next.landing && productId) next = { ...next, landing: productId };
  if (!next) next = { source: "direct", landing: productId, at: now };
  try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage blocked: counts still go out */ }
  return { source: next.source, medium: next.medium, campaign: next.campaign, landing: next.landing };
}

/** The remembered place, for checkout. */
export function currentVisit(): VisitSource | undefined {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    if (!saved || Date.now() - saved.at > KEEP_DAYS * 86_400_000) return undefined;
    return { source: saved.source, medium: saved.medium, campaign: saved.campaign, landing: saved.landing };
  } catch { return undefined; }
}

/** Sends one count to the server. Fire and forget: it never slows the page or blocks a sale. */
export function countVisit(kind: "view" | "add", productId: string) {
  try {
    if (navigator.webdriver) return;
    if (kind === "view") {
      const seen = `stall-seen-${productId}`;
      if (window.sessionStorage.getItem(seen)) return;
      window.sessionStorage.setItem(seen, "1");
    }
    const source = (kind === "view" ? rememberVisit(productId) : currentVisit())?.source ?? "direct";
    const body = JSON.stringify({ kind, productId, source });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      void fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => undefined);
    }
  } catch { /* never break the page */ }
}
