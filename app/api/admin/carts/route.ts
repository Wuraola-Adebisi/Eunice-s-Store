import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { deleteCart, sendDueReminders, sendReminderNow } from "../../../lib/carts";

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const body = (await request.json().catch(() => ({}))) as { action?: string; id?: string };
  if (body.action === "remind" && body.id) return NextResponse.json({ ok: await sendReminderNow(body.id) });
  if (body.action === "delete" && body.id) { await deleteCart(body.id); return NextResponse.json({ ok: true }); }
  if (body.action === "run") return NextResponse.json({ ok: true, ...(await sendDueReminders()) });
  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
