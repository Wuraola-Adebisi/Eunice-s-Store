import { NextResponse } from "next/server";
import { rateLimit } from "../../lib/rate-limit";
import { confirmDelivery } from "../../lib/orders";
import { getSettings } from "../../lib/cms";
import { sendOrderEmail } from "../../lib/emails";
import { getSiteUrl } from "../../lib/site";

const messages = {
  not_found: "We could not find an order with that number.",
  not_ready: "This order is not ready to be confirmed. It may be unpaid, or already delivered.",
  locked: "Too many wrong codes. Contact the store to unlock this order.",
  wrong_code: "That code is not correct.",
} as const;

export async function POST(request: Request) {
  const limited = await rateLimit(request, "deliver", 15, 600);
  if (limited) return limited;
  if (!(await getSettings()).riderCodeEntryEnabled) return NextResponse.json({ error: "Not available" }, { status: 404 });
  const body = (await request.json().catch(() => ({}))) as { number?: string; code?: string };
  const number = String(body.number ?? "").trim();
  const code = String(body.code ?? "").trim();
  if (!number || !/^\d{4}$/.test(code)) return NextResponse.json({ error: "Enter the order number and the 4-digit code." }, { status: 400 });
  const result = await confirmDelivery(number, code);
  if (!result.ok) return NextResponse.json({ error: messages[result.reason], attemptsLeft: result.attemptsLeft }, { status: result.reason === "locked" ? 423 : 400 });
  try {
    await sendOrderEmail("delivered", result.order, await getSettings(), getSiteUrl().toString());
  } catch (error) {
    console.error("Delivered email failed", error);
  }
  return NextResponse.json({ ok: true, customer: result.order.name.split(" ")[0] });
}
