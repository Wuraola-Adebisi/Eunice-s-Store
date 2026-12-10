import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { deleteDiscount, saveDiscount, setDiscountActive, type DiscountInput } from "../../../lib/discounts";

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const body = (await request.json().catch(() => ({}))) as { action?: string; code?: string; active?: boolean } & Partial<DiscountInput>;
  try {
    if (body.action === "save") { const code = await saveDiscount(body as DiscountInput); return NextResponse.json({ ok: true, code }); }
    if (body.action === "toggle" && body.code) { await setDiscountActive(body.code, body.active === true); return NextResponse.json({ ok: true }); }
    if (body.action === "delete" && body.code) { await deleteDiscount(body.code); return NextResponse.json({ ok: true }); }
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not save." }, { status: 400 });
  }
  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
