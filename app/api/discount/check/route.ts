import { NextResponse } from "next/server";
import { priceBrowserCart } from "../../../lib/cart-input";
import { checkDiscount } from "../../../lib/discounts";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { code?: string; items?: unknown };
  const { priced } = await priceBrowserCart(body.items);
  if (!priced.lines.length) return NextResponse.json({ ok: false, message: "Your cart is empty." }, { status: 400 });
  const result = await checkDiscount(body.code, priced.subtotalKobo);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
