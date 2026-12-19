import { readKey } from "./content-store";
import { getDb, nowIso } from "./db";
import { getSettings } from "./cms";
import { sendEmail } from "./emails";
import { renderNewsletter } from "./subscribers";
import { getSiteUrl } from "./site";
import type { AppliedDiscount, DiscountKind } from "./pricing";

/** How sharing works. Edited in Admin > Referrals. Money values are kobo. */
export type ReferralSettings = {
  enabled: boolean;
  /** What the friend gets off their first order. */
  friendKind: DiscountKind; friendValue: number; friendMinKobo: number;
  /** The thank-you code the sharer gets once the friend's order is paid. */
  rewardKind: DiscountKind; rewardValue: number; rewardMinKobo: number;
  /** How many days the thank-you code works for. */
  rewardDays: number;
};

export const defaultReferralSettings: ReferralSettings = {
  enabled: false,
  friendKind: "fixed", friendValue: 200000, friendMinKobo: 1500000,
  rewardKind: "fixed", rewardValue: 200000, rewardMinKobo: 1500000,
  rewardDays: 90,
};

export async function getReferralSettings(): Promise<ReferralSettings> {
  return { ...defaultReferralSettings, ...((await readKey<Partial<ReferralSettings>>("referrals")) ?? {}) };
}

/** "₦2,000 off" or "10% off". */
export function offText(kind: DiscountKind, value: number) {
  return kind === "percent" ? `${value}% off` : `₦${(value / 100).toLocaleString("en-NG")} off`;
}
const minText = (kobo: number) => (kobo > 0 ? ` an order of ₦${(kobo / 100).toLocaleString("en-NG")} or more` : " any order");

/** The plain promise, for buttons and messages: what the friend gets and what the sharer gets. */
export function referralPromise(s: ReferralSettings) {
  return {
    friend: `${offText(s.friendKind, s.friendValue)} their first order${s.friendMinKobo ? ` of ₦${(s.friendMinKobo / 100).toLocaleString("en-NG")} or more` : ""}`,
    reward: `${offText(s.rewardKind, s.rewardValue)}${minText(s.rewardMinKobo)}`,
  };
}

const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const randomPart = (n: number) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => LETTERS[b % LETTERS.length]).join("");
const normal = (code: unknown) => String(code ?? "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 32);

export type Referral = { code: string; email: string; name: string; createdAt: string; uses: number; rewards: number; lastUsedAt: string | null };
const fromRow = (r: Record<string, unknown>): Referral => ({ code: r.code as string, email: r.email as string, name: r.name as string, createdAt: r.created_at as string, uses: Number(r.uses), rewards: Number(r.rewards), lastUsedAt: (r.last_used_at as string) ?? null });

export async function findReferral(code: unknown): Promise<Referral | null> {
  const c = normal(code);
  if (c.length < 4) return null;
  try {
    const row = await getDb().prepare("SELECT * FROM referrals WHERE code = ?").bind(c).first<Record<string, unknown>>();
    return row ? fromRow(row) : null;
  } catch { return null; }
}

/** The buyer's own sharing code, made the first time it is needed. The first part is their first name, so friends recognise it. */
export async function referralCodeFor(email: string, name: string): Promise<string> {
  const db = getDb();
  const key = email.trim().toLowerCase();
  const existing = await db.prepare("SELECT code FROM referrals WHERE email = ?").bind(key).first<{ code: string }>();
  if (existing) return existing.code;
  const first = (name.trim().split(/\s+/)[0] ?? "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 8) || "FRIEND";
  for (let i = 0; i < 5; i += 1) {
    const code = `${first}-${randomPart(4)}`;
    const done = await db.prepare("INSERT INTO referrals (code, email, name, created_at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT DO NOTHING").bind(code, key, name.trim().slice(0, 80), nowIso()).run();
    if (done.meta?.changes) return code;
    const again = await db.prepare("SELECT code FROM referrals WHERE email = ?").bind(key).first<{ code: string }>();
    if (again) return again.code;
  }
  throw new Error("Could not make a sharing code");
}

/** Checks a friend's code against the order subtotal, like a discount code. Null when it is not a sharing code or sharing is off. */
export async function checkReferralCode(code: unknown, subtotalKobo: number): Promise<{ ok: true; discount: AppliedDiscount } | { ok: false; message: string } | null> {
  const settings = await getReferralSettings();
  if (!settings.enabled) return null;
  const found = await findReferral(code);
  if (!found) return null;
  if (subtotalKobo < settings.friendMinKobo) return { ok: false, message: `This friend code works on orders of ₦${(settings.friendMinKobo / 100).toLocaleString("en-NG")} or more.` };
  return { ok: true, discount: { code: found.code, kind: settings.friendKind, value: settings.friendValue, minSubtotalKobo: settings.friendMinKobo } };
}

/** A friend code is for someone's first order, and never for the person who shared it. */
export async function referralAllowedFor(code: string, email: string): Promise<string | null> {
  const found = await findReferral(code);
  if (!found) return null;
  const buyer = email.trim().toLowerCase();
  if (found.email === buyer) return "This is your own sharing code. Send it to a friend instead.";
  const before = await getDb().prepare("SELECT 1 FROM orders WHERE lower(email) = ? AND status IN ('paid', 'shipped', 'delivered') LIMIT 1").bind(buyer).first();
  if (before) return "Friend codes are for a first order. Welcome back, though!";
  return null;
}

async function mail(to: string, name: string, draft: { subject: string; heading: string; body: string; buttonLabel: string; buttonLink: string }) {
  const settings = await getSettings();
  const row = await getDb().prepare("SELECT token, source FROM subscribers WHERE email = ?").bind(to).first<{ token: string; source: string }>().catch(() => null);
  const { html, text } = renderNewsletter(draft, { name, token: row?.token ?? "", source: row?.source ?? "order" }, settings.brand, getSiteUrl().toString());
  return sendEmail(to, draft.subject, html, text);
}

/**
 * Runs once when an order is paid. Every buyer gets a sharing code. If the order used a friend's code,
 * that friend gets a single-use thank-you code by email.
 */
export async function afterPaidOrder(order: { email: string; name: string; number: string; discountCode: string | null }) {
  const settings = await getReferralSettings();
  if (!settings.enabled) return;
  await referralCodeFor(order.email, order.name);
  const found = order.discountCode ? await findReferral(order.discountCode) : null;
  if (!found || found.email === order.email.trim().toLowerCase()) return;
  const { saveDiscount } = await import("./discounts");
  const code = `THANKS-${randomPart(6)}`;
  await saveDiscount({
    code, kind: settings.rewardKind, value: settings.rewardValue, minSubtotalKobo: settings.rewardMinKobo, maxUses: 1,
    endsAt: new Date(Date.now() + settings.rewardDays * 86_400_000).toISOString(), note: `Thank-you for sharing (${found.code}, order ${order.number})`,
  });
  await getDb().prepare("UPDATE referrals SET uses = uses + 1, rewards = rewards + 1, last_used_at = ? WHERE code = ?").bind(nowIso(), found.code).run();
  const friend = order.name.trim().split(/\s+/)[0] || "Your friend";
  await mail(found.email, found.name, {
    subject: `${friend} ordered with your code. This is for you.`,
    heading: "Thank you for sharing, {name}.",
    body: `${friend} just placed their first order with your code. As a thank-you, here is ${offText(settings.rewardKind, settings.rewardValue)} your next order${settings.rewardMinKobo ? ` of ₦${(settings.rewardMinKobo / 100).toLocaleString("en-NG")} or more` : ""}.\n\nYour code: ${code}\n\nIt works once and lasts ${settings.rewardDays} days. Keep sharing your own code (${found.code}) and you get a new thank-you for every friend who orders.`,
    buttonLabel: "Treat yourself",
    buttonLink: "/shop",
  }).catch((e) => console.error("Referral reward email failed", e));
}

/** Emails a past buyer their sharing code. Says nothing about whether the email is on file. */
export async function emailReferralCode(email: string) {
  const settings = await getReferralSettings();
  if (!settings.enabled) return;
  const key = email.trim().toLowerCase();
  const buyer = await getDb().prepare("SELECT name FROM orders WHERE lower(email) = ? AND status IN ('paid', 'shipped', 'delivered') ORDER BY created_at DESC LIMIT 1").bind(key).first<{ name: string }>();
  if (!buyer) return;
  const code = await referralCodeFor(key, buyer.name);
  const promise = referralPromise(settings);
  await mail(key, buyer.name, {
    subject: "Your sharing code",
    heading: "Here is your code, {name}.",
    body: `Your code: ${code}\n\nShare it with friends. They get ${promise.friend}. When their order is paid, you get ${promise.reward}.\n\nYour link: ${getSiteUrl().toString().replace(/\/$/, "")}/?ref=${code}`,
    buttonLabel: "Share on WhatsApp",
    buttonLink: `https://wa.me/?text=${encodeURIComponent(`I shop at ${(await getSettings()).brand.name}. Use my code ${code} for ${promise.friend}: ${getSiteUrl().toString().replace(/\/$/, "")}/?ref=${code}`)}`,
  });
}

export async function listReferrals(): Promise<Referral[]> {
  try {
    const { results } = await getDb().prepare("SELECT * FROM referrals ORDER BY uses DESC, created_at DESC LIMIT 500").all<Record<string, unknown>>();
    return results.map(fromRow);
  } catch { return []; }
}
