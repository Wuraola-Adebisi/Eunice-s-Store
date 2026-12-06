import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { getOrderById, resetAttempts, setAdminNote, setStatus } from "../../../lib/orders";
import { getSettings } from "../../../lib/cms";
import { sendOrderEmail } from "../../../lib/emails";
import { getSiteUrl } from "../../../lib/site";

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const { id, action, note } = (await request.json()) as { id?: string; action?: string; note?: string };
  const order = id ? await getOrderById(id) : null;
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  const site = getSiteUrl().toString();
  if (action === "shipped" && order.status === "paid") {
    await setStatus(order.id, "shipped");
    await sendOrderEmail("shipped", { ...order, status: "shipped" }, await getSettings(), site);
  } else if (action === "delivered" && (order.status === "paid" || order.status === "shipped")) {
    await setStatus(order.id, "delivered");
    await sendOrderEmail("delivered", { ...order, status: "delivered" }, await getSettings(), site);
  } else if (action === "cancelled" && order.status !== "delivered") {
    await setStatus(order.id, "cancelled");
  } else if (action === "unlock") {
    await resetAttempts(order.id);
  } else if (action === "note") {
    await setAdminNote(order.id, String(note ?? ""));
  } else {
    return NextResponse.json({ error: "That action is not available for this order." }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
