"use client";

import { useState } from "react";
import type { Order } from "../lib/orders";
import type { ProductRecord } from "../lib/cms";
import type { StoreSettings } from "../lib/settings";
import { formatPrice } from "../lib/products";

async function call(url: string, method: string, body: unknown) {
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Request failed");
  return result;
}

function OrderCard({ order }: { order: Order }) {
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState(order.adminNote ?? "");
  const act = async (action: string) => {
    try { await call("/api/admin/orders", "POST", { id: order.id, action, note }); setMsg("Done. Reload to see the new status."); } catch (e) { setMsg((e as Error).message); }
  };
  return (
    <article className="admin-card">
      <header><strong>{order.number}</strong> <span className={`admin-status is-${order.status}`}>{order.status}</span> <span>{formatPrice(order.totalKobo)}</span></header>
      <p>{order.name} · {order.phone} · {order.email}</p>
      <p>{order.deliveryType === "park" ? `Park: ${order.parkName}` : `Home: ${[order.address, order.city, order.state].filter(Boolean).join(", ")}`}{order.notes ? ` · Note: ${order.notes}` : ""}</p>
      <ul>{order.items.map((item, i) => <li key={i}>{item.name} x {item.quantity}{item.freeUnits ? ` (${item.freeUnits} free)` : ""}{Object.values(item.options).length ? ` · ${Object.values(item.options).join(", ")}` : ""}</li>)}</ul>
      {order.gifts.length > 0 && <p>Gifts: {order.gifts.map((g) => g.name).join(", ")}</p>}
      {order.deliveryCode && <p>Code: <strong>{order.deliveryCode}</strong> · wrong tries: {order.codeAttempts}</p>}
      <div className="admin-actions">
        {order.status === "paid" && <button onClick={() => act("shipped")}>Mark shipped</button>}
        {(order.status === "paid" || order.status === "shipped") && <button onClick={() => act("delivered")}>Mark delivered</button>}
        {order.status !== "delivered" && order.status !== "cancelled" && <button onClick={() => confirm("Cancel this order?") && act("cancelled")}>Cancel</button>}
        {order.codeAttempts >= 5 && <button onClick={() => act("unlock")}>Unlock code</button>}
      </div>
      <div className="admin-note"><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Internal note" /><button onClick={() => act("note")}>Save note</button></div>
      {msg && <p role="status">{msg}</p>}
    </article>
  );
}

function JsonEditor({ label, storeKey, initial }: { label: string; storeKey: string; initial: unknown }) {
  const [text, setText] = useState(JSON.stringify(initial, null, 2));
  const [msg, setMsg] = useState("");
  async function save() {
    try { await call("/api/admin/content", "PUT", { key: storeKey, value: JSON.parse(text) }); setMsg("Saved. The live page updates right away."); } catch (e) { setMsg((e as Error).message); }
  }
  async function upload(file: File) {
    const form = new FormData(); form.set("file", file);
    const response = await fetch("/api/admin/upload", { method: "POST", body: form });
    const result = await response.json();
    setMsg(response.ok ? `Uploaded. Paste this URL where the image goes: ${result.url}` : result.error);
  }
  return (
    <details className="admin-card">
      <summary>{label}</summary>
      <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} rows={24} />
      <div className="admin-actions"><button onClick={save}>Save</button><label className="admin-upload">Upload image<input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} /></label></div>
      {msg && <p role="status">{msg}</p>}
    </details>
  );
}

export default function AdminPanel({ orders, products, settings }: { orders: Order[]; products: ProductRecord[]; settings: StoreSettings }) {
  const [tab, setTab] = useState<"orders" | "content">("orders");
  return (
    <main className="admin-main">
      <h1>Eunice&apos;s Store admin</h1>
      <nav className="admin-tabs"><button onClick={() => setTab("orders")} aria-pressed={tab === "orders"}>Orders ({orders.length})</button><button onClick={() => setTab("content")} aria-pressed={tab === "content"}>Content</button><a href="/admin/email-preview">Email previews</a></nav>
      {tab === "orders" ? (orders.length ? orders.map((order) => <OrderCard key={order.id} order={order} />) : <p>No orders yet.</p>) : (
        <>
          <p>Edit the JSON and save. Prices are in kobo (100 kobo = 1 naira). Upload an image, then paste its URL into a product&apos;s image fields.</p>
          <JsonEditor label="Store settings (fees, parks, offers, CAC certificate)" storeKey="settings" initial={settings} />
          {products.map((product) => <JsonEditor key={product.id} label={`Product: ${product.name}`} storeKey={`product:${product.id}`} initial={product} />)}
        </>
      )}
    </main>
  );
}
