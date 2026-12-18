"use client";

import { useState } from "react";
import type { Order } from "../../lib/orders";
import { formatPrice } from "../../lib/products";
import { adminCall, reloadTo } from "./adminApi";
import { sourceLabel } from "../../lib/sources";

/** A message to paste into WhatsApp for the rider. The rider releases the parcel only to someone who says the code. */
function copyRiderMessage(order: Order) {
  const where = order.deliveryType === "park" ? `Park pickup: ${[order.parkName, order.city, order.state].filter(Boolean).join(", ")}` : `Deliver to: ${[order.address, order.city, order.state].filter(Boolean).join(", ")}`;
  const items = order.items.map((item) => `${item.name} x ${item.quantity}${Object.values(item.options).length ? ` (${Object.values(item.options).join(", ")})` : ""}`).join("; ");
  const text = [`Order ${order.number}`, `Customer: ${order.name}, ${order.phone}`, where, `Items: ${items}`, order.notes ? `Notes: ${order.notes}` : "", `CODE: ${order.deliveryCode}`, "Hand the parcel over only to the person who tells you this code."].filter(Boolean).join("\n");
  void navigator.clipboard.writeText(text).then(() => alert("Copied. Paste it into WhatsApp."), () => prompt("Copy this message:", text));
}

/** Copies a ready-to-send WhatsApp message with this buyer's private review link. */
async function reviewAsk(order: Order, setMsg: (m: string) => void, brand: string) {
  try {
    const { url } = await adminCall("/api/admin/reviews", "POST", { id: order.id, action: "link" });
    const text = `Hi ${order.name.split(" ")[0]}, it is ${brand}. We hope you are enjoying your order. Would you leave a quick review? It takes a minute and photos are welcome: ${url}`;
    await navigator.clipboard.writeText(text);
    setMsg("Copied. Paste it into WhatsApp.");
  } catch (e) { setMsg((e as Error).message); }
}

/** When the order came in: the payment time for paid orders, otherwise the time it was started. */
export const orderTime = (order: Order) => order.paidAt ?? order.createdAt;
const when = (order: Order) => new Date(orderTime(order)).toLocaleString("en-NG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Africa/Lagos" });

export default function OrderCard({ order, brand }: { order: Order; brand: string }) {
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState(order.adminNote ?? "");
  const act = async (action: string) => {
    try { await adminCall("/api/admin/orders", "POST", { id: order.id, action, note });
      if (action === "note") setMsg("Note saved.");
      else reloadTo("orders"); } catch (e) { setMsg((e as Error).message); }
  };
  return (
    <article className="admin-card">
      <header><strong>{order.number}</strong> <span className={`admin-status is-${order.status}`}>{order.status}</span> <span>{formatPrice(order.totalKobo)}</span> <span className="admin-when">{when(order)}</span>{order.source !== "website" && <span className="admin-source">{sourceLabel(order.source)} sale</span>}</header>
      <p>{[order.name, order.phone, order.email].filter(Boolean).join(" · ")}</p>
      <p>{order.deliveryType === "park" ? `Park: ${[order.parkName, order.city, order.state].filter(Boolean).join(", ") || "not given"}` : `Home: ${[order.address, order.city, order.state].filter(Boolean).join(", ") || "not given"}`}{order.notes ? ` · Note: ${order.notes}` : ""}</p>
      <ul>{order.items.map((item, i) => <li key={i}>{item.name} x {item.quantity}{item.freeUnits ? ` (${item.freeUnits} free)` : ""}{Object.values(item.options).length ? ` · ${Object.values(item.options).join(", ")}` : ""}</li>)}</ul>
      {order.gifts.length > 0 && <p>Gifts: {order.gifts.map((g) => g.name).join(", ")}</p>}
      {order.discountCode && <p>Discount: {order.discountCode} (-{formatPrice(order.discountKobo)})</p>}
      {order.deliveryCode && <p>Rider code: <strong>{order.deliveryCode}</strong>{order.codeAttempts > 0 ? ` · wrong tries on the site: ${order.codeAttempts}` : ""} <button type="button" onClick={() => copyRiderMessage(order)}>Copy rider message</button></p>}
      <div className="admin-actions">
        {order.status === "paid" && <button onClick={() => act("shipped")}>Mark shipped</button>}
        {(order.status === "paid" || order.status === "shipped") && <button onClick={() => act("delivered")}>Mark delivered</button>}
        {order.status !== "delivered" && order.status !== "cancelled" && <button onClick={() => confirm(order.status === "pending" ? "Cancel this order?" : "Cancel this order? Its units go back into stock. Refund the customer yourself.") && act("cancelled")}>Cancel</button>}
        {order.status === "delivered" && <button onClick={() => reviewAsk(order, setMsg, brand)}>Ask for a review on WhatsApp</button>}
        {order.status === "delivered" && order.email && <button onClick={async () => { try { const r = await adminCall("/api/admin/reviews", "POST", { id: order.id, action: "request" }); setMsg(r.ok ? "Review email sent." : "Email not sent. Check that Resend is set up."); } catch (e) { setMsg((e as Error).message); } }}>Email a review request</button>}
        {order.codeAttempts >= 5 && <button onClick={() => act("unlock")}>Unlock code</button>}
      </div>
      <div className="admin-note"><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Internal note" /><button onClick={() => act("note")}>Save note</button></div>
      {msg && <p role="status">{msg}</p>}
    </article>
  );
}

