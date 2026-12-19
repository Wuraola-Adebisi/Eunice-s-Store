import { NextResponse } from "next/server";
import { rateLimit } from "../../lib/rate-limit";
import { emailReferralCode } from "../../lib/referrals";

/** Sends a past buyer their sharing code by email. Always answers the same way, so it never reveals who has ordered. */
export async function POST(request: Request) {
  const limited = await rateLimit(request, "refer", 5, 3600);
  if (limited) return limited;
  const { email } = (await request.json().catch(() => ({}))) as { email?: unknown };
  if (typeof email === "string" && /^\S+@\S+\.\S+$/.test(email.trim())) await emailReferralCode(email.slice(0, 254)).catch((e) => console.error("Referral code email failed", e));
  return NextResponse.json({ ok: true });
}
