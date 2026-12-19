import { getDb, nowIso } from "./db";
import type { AppliedDiscount, DiscountKind } from "./pricing";

export type DiscountCode = {
  code: string; kind: DiscountKind; value: number; minSubtotalKobo: number; maxUses: number | null; usedCount: number;
  startsAt: string | null; endsAt: string | null; active: boolean; note: string; createdAt: string;
};

type Row = Record<string, unknown>;
const fromRow = (row: Row): DiscountCode => ({
  code: row.code as string, kind: row.kind as DiscountKind, value: row.value as number, minSubtotalKobo: (row.min_subtotal_kobo as number) ?? 0,
  maxUses: (row.max_uses as number | null) ?? null, usedCount: (row.used_count as number) ?? 0, startsAt: (row.starts_at as string) ?? null,
  endsAt: (row.ends_at as string) ?? null, active: row.active === 1 || row.active === true, note: (row.note as string) ?? "", createdAt: row.created_at as string,
});

const normaliseCode = (code: unknown) => String(code ?? "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 32);

export async function listDiscounts() {
  const { results } = await getDb().prepare("SELECT * FROM discount_codes ORDER BY created_at DESC").all<Row>();
  return results.map(fromRow);
}

export async function getDiscount(code: string) {
  const row = await getDb().prepare("SELECT * FROM discount_codes WHERE code = ?").bind(normaliseCode(code)).first<Row>();
  return row ? fromRow(row) : null;
}

export type DiscountInput = { code: string; kind: DiscountKind; value: number; minSubtotalKobo?: number; maxUses?: number | null; startsAt?: string | null; endsAt?: string | null; note?: string; active?: boolean };

/** Creates a code, or updates it if the name already exists. Throws a readable message on bad input. */
export async function saveDiscount(input: DiscountInput) {
  const code = normaliseCode(input.code);
  if (code.length < 3) throw new Error("A code needs at least 3 letters or numbers.");
  if (input.kind !== "percent" && input.kind !== "fixed") throw new Error("Choose percent or a fixed amount.");
  const value = Math.floor(Number(input.value));
  if (!Number.isFinite(value) || value < 1) throw new Error("Enter an amount above zero.");
  if (input.kind === "percent" && value > 100) throw new Error("A percentage cannot be more than 100.");
  const maxUses = input.maxUses ? Math.max(1, Math.floor(Number(input.maxUses))) : null;
  const date = (v?: string | null) => (v ? new Date(v).toISOString() : null);
  await getDb().prepare(
    `INSERT INTO discount_codes (code, kind, value, min_subtotal_kobo, max_uses, starts_at, ends_at, active, note, created_at)
     VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10)
     ON CONFLICT(code) DO UPDATE SET kind=?2, value=?3, min_subtotal_kobo=?4, max_uses=?5, starts_at=?6, ends_at=?7, active=?8, note=?9`,
  ).bind(code, input.kind, value, Math.max(0, Math.floor(Number(input.minSubtotalKobo ?? 0))), maxUses, date(input.startsAt), date(input.endsAt), input.active === false ? 0 : 1, String(input.note ?? "").slice(0, 200), nowIso()).run();
  return code;
}

export async function setDiscountActive(code: string, active: boolean) {
  await getDb().prepare("UPDATE discount_codes SET active = ? WHERE code = ?").bind(active ? 1 : 0, normaliseCode(code)).run();
}

export async function deleteDiscount(code: string) {
  await getDb().prepare("DELETE FROM discount_codes WHERE code = ?").bind(normaliseCode(code)).run();
}

/** Counts one use. Called once, when an order using the code is paid. */
export async function redeemDiscount(code: string) {
  await getDb().prepare("UPDATE discount_codes SET used_count = used_count + 1 WHERE code = ?").bind(normaliseCode(code)).run();
}

export type DiscountCheck = { ok: true; discount: AppliedDiscount } | { ok: false; message: string };

/** Checks a code against the order subtotal. The same check runs when the buyer applies it and again at checkout. */
export async function checkDiscount(rawCode: unknown, subtotalKobo: number, now = new Date()): Promise<DiscountCheck> {
  const code = normaliseCode(rawCode);
  if (!code) return { ok: false, message: "Enter a discount code." };
  const found = await getDiscount(code);
  if (!found) {
    // Not a store code: it may be a customer's sharing code.
    const { checkReferralCode } = await import("./referrals");
    const friend = await checkReferralCode(code, subtotalKobo).catch(() => null);
    if (friend) return friend;
  }
  if (!found || !found.active) return { ok: false, message: "That code is not valid." };
  if (found.startsAt && now < new Date(found.startsAt)) return { ok: false, message: "That code is not active yet." };
  if (found.endsAt && now > new Date(found.endsAt)) return { ok: false, message: "That code has expired." };
  if (found.maxUses !== null && found.usedCount >= found.maxUses) return { ok: false, message: "That code has been used up." };
  if (subtotalKobo < found.minSubtotalKobo) return { ok: false, message: `That code needs an order of at least ₦${(found.minSubtotalKobo / 100).toLocaleString("en-NG")}.` };
  return { ok: true, discount: { code: found.code, kind: found.kind, value: found.value, minSubtotalKobo: found.minSubtotalKobo } };
}
