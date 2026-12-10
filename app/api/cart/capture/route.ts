import { NextResponse } from "next/server";
import { rateLimit } from "../../../lib/rate-limit";
import { priceBrowserCart } from "../../../lib/cart-input";
import { captureCart, isEmail } from "../../../lib/carts";

/** Remembers the cart of someone who has typed their email at checkout, so a reminder can go out if they leave. */
export async function POST(request: Request) {
  const limited = await rateLimit(request, "capture", 10, 600);
  if (limited) return limited;
  const body = (await request.json().catch(() => ({}))) as { email?: string; name?: string; items?: unknown };
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!isEmail(email)) return NextResponse.json({ ok: false }, { status: 400 });
  const { items, priced } = await priceBrowserCart(body.items);
  if (items.length) await captureCart(email, String(body.name ?? ""), items, priced.subtotalKobo);
  return NextResponse.json({ ok: true });
}
