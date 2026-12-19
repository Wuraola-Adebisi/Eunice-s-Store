import { NextResponse } from "next/server";
import { writeKey } from "../../../lib/cms";
import { isAdminRequest } from "../../../lib/admin-auth";
import { stockFromProductSave } from "../../../lib/stock";

export async function PUT(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const { key, value, stockWas } = (await request.json()) as { key?: string; value?: unknown; stockWas?: unknown };
  if (!key || !/^(settings|pages|catalogue|site-copy|promo|referrals|product:[a-z0-9-]+)$/.test(key) || typeof value !== "object" || value === null) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  if (key.startsWith("product:")) {
    // Keeps sales made while the page was open, and logs a changed count in the stock log.
    const record = value as Record<string, unknown>;
    const stock = await stockFromProductSave(key.slice("product:".length), record.stock, stockWas ?? null);
    if (stock === undefined) delete record.stock; else record.stock = stock;
    await writeKey(key, record);
    return NextResponse.json({ ok: true, stock: stock ?? null });
  }
  await writeKey(key, value);
  return NextResponse.json({ ok: true });
}
