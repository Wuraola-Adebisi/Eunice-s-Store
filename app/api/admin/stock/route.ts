import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { getAdminProducts, writeKey } from "../../../lib/cms";
import { readKey } from "../../../lib/content-store";
import { adjustStock, type StockReason } from "../../../lib/stock";

const REASONS: Record<string, { mode: "add" | "remove" | "set"; reason: StockReason }> = {
  restock: { mode: "add", reason: "restock" },
  damaged: { mode: "remove", reason: "damaged" },
  count: { mode: "set", reason: "count" },
};

/** Stock changes made in admin: new stock in, damaged or lost units out, a recount, or the warning level. */
export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const { productId, action, units, note } = (await request.json()) as { productId?: string; action?: string; units?: number; note?: string };
  const product = (await getAdminProducts()).find((p) => p.id === productId);
  if (!product) return NextResponse.json({ error: "No such product." }, { status: 404 });
  const amount = Math.floor(Number(units));
  if (!Number.isFinite(amount) || amount < 0 || amount > 100_000) return NextResponse.json({ error: "Enter a number of units." }, { status: 400 });

  if (action === "warnAt") {
    const saved = (await readKey<Record<string, unknown>>(`product:${product.id}`)) ?? {};
    await writeKey(`product:${product.id}`, { ...saved, lowStockAt: amount });
    return NextResponse.json({ ok: true });
  }
  const kind = REASONS[action ?? ""];
  if (!kind) return NextResponse.json({ error: "Unknown change." }, { status: 400 });
  if (kind.mode !== "set" && amount < 1) return NextResponse.json({ error: "Enter at least 1 unit." }, { status: 400 });
  if (kind.mode !== "set" && typeof product.stock !== "number") return NextResponse.json({ error: "This product is not counted yet. Set its count first." }, { status: 400 });
  const result = await adjustStock(product.id, kind.mode, amount, kind.reason, typeof note === "string" ? note : "");
  return NextResponse.json({ ok: true, stock: result?.stock });
}
