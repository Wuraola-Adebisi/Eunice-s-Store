"use client";

import { useEffect, useState } from "react";
import type { Order } from "../lib/orders";
import type { ProductRecord } from "../lib/cms";
import type { StoreSettings } from "../lib/settings";
import type { DiscountCode } from "../lib/discounts";
import type { SavedCart } from "../lib/carts";
import ProductEditor from "./admin/ProductEditor";
import ReviewsTab from "./admin/ReviewsTab";
import ProductsTab from "./admin/ProductsTab";
import SiteTextTab from "./admin/SiteTextTab";
import type { SiteContent } from "../lib/site-copy";
import PagesTab from "./admin/PagesTab";
import type { PageRecord } from "../lib/page-types";
import type { StoredReview } from "../lib/reviews";
import { List, Naira, Photo, Text, Check as CheckField } from "./admin/fields";
import { formatPrice } from "../lib/products";

async function call(url: string, method: string, body: unknown) {
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Request failed");
  return result;
}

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
    const { url } = await call("/api/admin/reviews", "POST", { id: order.id, action: "link" });
    const text = `Hi ${order.name.split(" ")[0]}, it is ${brand}. We hope you are enjoying your order. Would you leave a quick review? It takes a minute and photos are welcome: ${url}`;
    await navigator.clipboard.writeText(text);
    setMsg("Copied. Paste it into WhatsApp.");
  } catch (e) { setMsg((e as Error).message); }
}

function OrderCard({ order, brand }: { order: Order; brand: string }) {
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState(order.adminNote ?? "");
  const act = async (action: string) => {
    try { await call("/api/admin/orders", "POST", { id: order.id, action, note }); setMsg("Done. Reload to see the new status."); } catch (e) { setMsg((e as Error).message); }
  };
  return (
    <article className="admin-card">
      <header><strong>{order.number}</strong> <span className={`admin-status is-${order.status}`}>{order.status}</span> <span>{formatPrice(order.totalKobo)}</span></header>
      <p>{order.name} · {order.phone} · {order.email}</p>
      <p>{order.deliveryType === "park" ? `Park: ${[order.parkName, order.city, order.state].filter(Boolean).join(", ")}` : `Home: ${[order.address, order.city, order.state].filter(Boolean).join(", ")}`}{order.notes ? ` · Note: ${order.notes}` : ""}</p>
      <ul>{order.items.map((item, i) => <li key={i}>{item.name} x {item.quantity}{item.freeUnits ? ` (${item.freeUnits} free)` : ""}{Object.values(item.options).length ? ` · ${Object.values(item.options).join(", ")}` : ""}</li>)}</ul>
      {order.gifts.length > 0 && <p>Gifts: {order.gifts.map((g) => g.name).join(", ")}</p>}
      {order.discountCode && <p>Discount: {order.discountCode} (-{formatPrice(order.discountKobo)})</p>}
      {order.deliveryCode && <p>Rider code: <strong>{order.deliveryCode}</strong>{order.codeAttempts > 0 ? ` · wrong tries on the site: ${order.codeAttempts}` : ""} <button type="button" onClick={() => copyRiderMessage(order)}>Copy rider message</button></p>}
      <div className="admin-actions">
        {order.status === "paid" && <button onClick={() => act("shipped")}>Mark shipped</button>}
        {(order.status === "paid" || order.status === "shipped") && <button onClick={() => act("delivered")}>Mark delivered</button>}
        {order.status !== "delivered" && order.status !== "cancelled" && <button onClick={() => confirm("Cancel this order?") && act("cancelled")}>Cancel</button>}
        {order.status === "delivered" && <button onClick={() => reviewAsk(order, setMsg, brand)}>Ask for a review on WhatsApp</button>}
        {order.status === "delivered" && <button onClick={async () => { try { const r = await call("/api/admin/reviews", "POST", { id: order.id, action: "request" }); setMsg(r.ok ? "Review email sent." : "Email not sent. Check that Resend is set up."); } catch (e) { setMsg((e as Error).message); } }}>Email a review request</button>}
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


const naira = (kobo: number) => `₦${(kobo / 100).toLocaleString("en-NG")}`;

function DiscountsTab({ discounts }: { discounts: DiscountCode[] }) {
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ code: "", kind: "percent", value: "10", minSpend: "", maxUses: "", endsAt: "", note: "" });
  const set = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));
  async function run(body: Record<string, unknown>, done: string) {
    try { await call("/api/admin/discounts", "POST", body); setMsg(done + " Reload to see the list."); } catch (e) { setMsg((e as Error).message); }
  }
  const save = () => run({ action: "save", code: form.code, kind: form.kind, value: form.kind === "fixed" ? Math.round(Number(form.value) * 100) : Number(form.value), minSubtotalKobo: Math.round(Number(form.minSpend || 0) * 100), maxUses: form.maxUses ? Number(form.maxUses) : null, endsAt: form.endsAt || null, note: form.note }, "Saved.");
  return (
    <>
      <article className="admin-card">
        <h2>New discount code</h2>
        <div className="admin-form">
          <label>Code<input value={form.code} onChange={(e) => set("code", e.target.value.toUpperCase())} placeholder="WELCOME10" maxLength={32} /></label>
          <label>Type<select value={form.kind} onChange={(e) => set("kind", e.target.value)}><option value="percent">Percent off</option><option value="fixed">Naira off</option></select></label>
          <label>{form.kind === "percent" ? "Percent" : "Amount in naira"}<input type="number" min={1} value={form.value} onChange={(e) => set("value", e.target.value)} /></label>
          <label>Minimum order, naira (optional)<input type="number" min={0} value={form.minSpend} onChange={(e) => set("minSpend", e.target.value)} /></label>
          <label>Total uses allowed (optional)<input type="number" min={1} value={form.maxUses} onChange={(e) => set("maxUses", e.target.value)} /></label>
          <label>Ends on (optional)<input type="date" value={form.endsAt} onChange={(e) => set("endsAt", e.target.value)} /></label>
          <label className="admin-wide">Note to yourself<input value={form.note} onChange={(e) => set("note", e.target.value)} placeholder="Instagram giveaway" maxLength={200} /></label>
        </div>
        <div className="admin-actions"><button onClick={save}>Save code</button></div>
        {msg && <p role="status">{msg}</p>}
      </article>
      {discounts.length === 0 ? <p>No discount codes yet.</p> : discounts.map((d) => (
        <article className="admin-card" key={d.code}>
          <header><strong>{d.code}</strong> <span className={`admin-status ${d.active ? "is-paid" : "is-cancelled"}`}>{d.active ? "active" : "off"}</span> <span>{d.kind === "percent" ? `${d.value}% off` : `${naira(d.value)} off`}</span></header>
          <p>Used {d.usedCount}{d.maxUses ? ` of ${d.maxUses}` : ""} times{d.minSubtotalKobo ? ` · minimum order ${naira(d.minSubtotalKobo)}` : ""}{d.endsAt ? ` · ends ${new Date(d.endsAt).toLocaleDateString("en-NG")}` : ""}{d.note ? ` · ${d.note}` : ""}</p>
          <div className="admin-actions">
            <button onClick={() => run({ action: "toggle", code: d.code, active: !d.active }, d.active ? "Switched off." : "Switched on.")}>{d.active ? "Switch off" : "Switch on"}</button>
            <button onClick={() => { if (confirm(`Delete ${d.code}?`)) void run({ action: "delete", code: d.code }, "Deleted."); }}>Delete</button>
          </div>
        </article>
      ))}
    </>
  );
}

function CartsTab({ carts }: { carts: SavedCart[] }) {
  const [msg, setMsg] = useState("");
  async function run(body: Record<string, unknown>, done: string) {
    try { const result = await call("/api/admin/carts", "POST", body); setMsg(`${done}${result.sent !== undefined ? ` Sent ${result.sent} of ${result.checked} waiting.` : ""} Reload to see the list.`); } catch (e) { setMsg((e as Error).message); }
  }
  return (
    <>
      <p>Carts of people who typed their email at checkout and did not pay. Reminders go out on their own, as set in Settings. Orders that get paid close their cart automatically.</p>
      <div className="admin-actions"><button onClick={() => run({ action: "run" }, "Checked.")}>Send due reminders now</button></div>
      {msg && <p role="status">{msg}</p>}
      {carts.length === 0 ? <p>No saved carts yet.</p> : carts.map((c) => (
        <article className="admin-card" key={c.id}>
          <header><strong>{c.email}</strong> <span className={`admin-status ${c.status === "open" ? "is-pending" : c.status === "recovered" ? "is-paid" : "is-cancelled"}`}>{c.status}</span> <span>{naira(c.totalKobo)}</span></header>
          <p>{c.items.length} item line{c.items.length === 1 ? "" : "s"} · last active {new Date(c.updatedAt).toLocaleString("en-NG")} · reminders sent: {c.remindersSent}</p>
          <div className="admin-actions">
            {c.status === "open" && <button onClick={() => run({ action: "remind", id: c.id }, "Reminder sent.")}>Send reminder now</button>}
            <button onClick={() => { if (confirm("Delete this saved cart?")) void run({ action: "delete", id: c.id }, "Deleted."); }}>Delete</button>
          </div>
        </article>
      ))}
    </>
  );
}

function SettingsTab({ settings }: { settings: StoreSettings }) {
  const [s, setS] = useState(settings);
  const [msg, setMsg] = useState("");
  async function save() {
    try { await call("/api/admin/content", "PUT", { key: "settings", value: s }); setMsg("Saved. The live site updates right away."); } catch (e) { setMsg((e as Error).message); }
  }
  const ac = s.abandonedCarts;
  return (
    <article className="admin-card">
      <h2>Store settings</h2>
      <div className="admin-form">
        <label>Store name, used in text, titles and emails<input value={s.brand.name} maxLength={60} onChange={(e) => setS({ ...s, brand: { ...s.brand, name: e.target.value } })} /></label>
        <label>Logo word<input value={s.brand.short} maxLength={30} onChange={(e) => setS({ ...s, brand: { ...s.brand, short: e.target.value } })} /></label>
        <label>Logo tag, the small word on the lime highlight (empty for none)<input value={s.brand.tag} maxLength={20} onChange={(e) => setS({ ...s, brand: { ...s.brand, tag: e.target.value } })} /></label>
        <label className="admin-check"><input type="checkbox" checked={s.freeDelivery} onChange={(e) => setS({ ...s, freeDelivery: e.target.checked })} /> Free delivery on every order and every product page</label>
        <label className="admin-check"><input type="checkbox" checked={s.riderCodeEntryEnabled} onChange={(e) => setS({ ...s, riderCodeEntryEnabled: e.target.checked })} /> Let riders confirm deliveries on the website at /deliver (optional, off by default)</label>
        <label className="admin-check"><input type="checkbox" checked={ac.enabled} onChange={(e) => setS({ ...s, abandonedCarts: { ...ac, enabled: e.target.checked } })} /> Send abandoned cart reminders</label>
        <label>First reminder after (hours)<input type="number" min={1} value={ac.firstAfterHours} onChange={(e) => setS({ ...s, abandonedCarts: { ...ac, firstAfterHours: Math.max(1, Number(e.target.value)) } })} /></label>
        <label>Second reminder after (hours)<input type="number" min={2} value={ac.secondAfterHours} onChange={(e) => setS({ ...s, abandonedCarts: { ...ac, secondAfterHours: Math.max(2, Number(e.target.value)) } })} /></label>
        <label className="admin-wide">Discount code added to the second reminder (optional, make it in Discounts first)<input value={ac.recoveryCode} onChange={(e) => setS({ ...s, abandonedCarts: { ...ac, recoveryCode: e.target.value.toUpperCase() } })} placeholder="COMEBACK5" /></label>
        <label className="admin-check"><input type="checkbox" checked={s.sampleReviews ?? true} onChange={(e) => setS({ ...s, sampleReviews: e.target.checked })} /> Show placeholder reviews on products with no real reviews yet (turn this off before launch)</label>
        <label className="admin-check"><input type="checkbox" checked={s.reviewRequests.enabled} onChange={(e) => setS({ ...s, reviewRequests: { ...s.reviewRequests, enabled: e.target.checked } })} /> Email buyers a review request after delivery</label>
        <label>Send it this many days after delivery<input type="number" min={1} max={30} value={s.reviewRequests.afterDays} onChange={(e) => setS({ ...s, reviewRequests: { ...s.reviewRequests, afterDays: Math.max(1, Number(e.target.value)) } })} /></label>
        <label className="admin-wide">Thank-you code shown after any review, whatever the rating (optional, make it in Discounts first)<input value={s.reviewRequests.thanksCode} onChange={(e) => setS({ ...s, reviewRequests: { ...s.reviewRequests, thanksCode: e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, "") } })} /></label>
        <label>Support email<input type="email" value={s.supportEmail} onChange={(e) => setS({ ...s, supportEmail: e.target.value })} /></label>
        <label>Meta Pixel ID<input value={s.metaPixelId ?? ""} onChange={(e) => setS({ ...s, metaPixelId: e.target.value.replace(/\D/g, "") })} placeholder="Add when the ad account is ready" inputMode="numeric" /></label>
        <label>WhatsApp number<input value={s.whatsappNumber} onChange={(e) => setS({ ...s, whatsappNumber: e.target.value })} placeholder="2348012345678" /></label>
        <label>Delivery days, from<input type="number" min={1} value={s.deliveryDaysMin} onChange={(e) => setS({ ...s, deliveryDaysMin: Number(e.target.value) })} /></label>
        <label>Delivery days, to<input type="number" min={1} value={s.deliveryDaysMax} onChange={(e) => setS({ ...s, deliveryDaysMax: Number(e.target.value) })} /></label>
        <label>Return window (days)<input type="number" min={0} value={s.returnDays} onChange={(e) => setS({ ...s, returnDays: Number(e.target.value) })} /></label>
        <label>Park pickup fee, naira (charged only when free delivery is off)<input type="number" min={0} value={s.parkPickupFeeKobo / 100} onChange={(e) => setS({ ...s, parkPickupFeeKobo: Math.round(Number(e.target.value) * 100) })} /></label>
        <label>Home delivery fee, naira (charged only when free delivery is off)<input type="number" min={0} value={s.homeDeliveryFeeKobo / 100} onChange={(e) => setS({ ...s, homeDeliveryFeeKobo: Math.round(Number(e.target.value) * 100) })} /></label>
      </div>
      <h3 className="ed-h3">Currencies shoppers can switch to</h3>
      <p className="admin-note">Customers always pay in naira. Other currencies are a guide. Rates refresh once a day on their own. The rate you set here is only the backup if that feed is down. Naira is always first.</p>
      <div className="ed-grid">
        <List<{ code: string; name: string; nairaPerUnit: number }> label="Currencies" hint="Rate means how many naira one unit is worth, for example 1 USD = 1500" items={s.currencies.filter((c) => c.code !== "NGN")} onChange={(rest) => setS({ ...s, currencies: [{ code: "NGN", name: "Nigerian naira", nairaPerUnit: 1 }, ...rest] })} blank={() => ({ code: "", name: "", nairaPerUnit: 1000 })} addLabel="Add a currency" max={8}
          render={(c, set) => <><Text label="Code (3 letters)" value={c.code} onChange={(v) => set({ ...c, code: v.toUpperCase().slice(0, 3) })} placeholder="USD" /><Text label="Name" value={c.name} onChange={(v) => set({ ...c, name: v })} placeholder="US dollar" /><Naira label="1 unit is worth (naira)" kobo={Math.round(c.nairaPerUnit * 100)} onChange={(v) => set({ ...c, nairaPerUnit: (v ?? 0) / 100 })} /></>} />
      </div>
      <h3 className="ed-h3">Business registration (shown on every product page)</h3>
      <div className="ed-grid">
        <Text label="Registered business name" value={s.cac.businessName} onChange={(v) => setS({ ...s, cac: { ...s.cac, businessName: v, isPlaceholder: false } })} />
        <Text label="RC number" value={s.cac.rcNumber} onChange={(v) => setS({ ...s, cac: { ...s.cac, rcNumber: v, isPlaceholder: false } })} />
        <Photo label="Certificate photo" value={s.cac.image} onChange={(url) => setS({ ...s, cac: { ...s.cac, image: url, isPlaceholder: false } })} hint="Upload a clear photo or scan of your CAC certificate" />
        <CheckField label="This is still a placeholder (tick if you have not added the real certificate)" checked={s.cac.isPlaceholder} onChange={(v) => setS({ ...s, cac: { ...s.cac, isPlaceholder: v } })} />
      </div>
      <div className="admin-actions"><button onClick={save}>Save settings</button></div>
      {msg && <p role="status">{msg}</p>}
    </article>
  );
}

const emailTypes = [
  { kind: "confirmation", name: "Order confirmed", when: "Sent to the customer as soon as payment goes through. Includes their delivery code." },
  { kind: "shipped", name: "On its way", when: "Sent when you press Mark shipped on an order." },
  { kind: "delivered", name: "Delivered", when: "Sent when you press Mark delivered, or when the rider code is confirmed on the site." },
  { kind: "reminder1", name: "Cart reminder 1", when: "Sent to someone who left their email at checkout and did not pay (first reminder)." },
  { kind: "reminder2", name: "Cart reminder 2", when: "The second reminder. It includes your recovery discount code if you set one in Settings." },
];

function EmailsTab() {
  const [kind, setKind] = useState("confirmation");
  const [mail, setMail] = useState<{ subject: string; html: string } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    setMail(null); setError("");
    fetch(`/api/admin/email-preview?kind=${kind}`).then((r) => r.ok ? r.json() : Promise.reject(new Error("Could not load the preview."))).then((m) => live && setMail(m)).catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [kind]);
  const current = emailTypes.find((e) => e.kind === kind)!;
  return (
    <>
      <p className="ed-intro">Your store sends five emails. This is how each one looks, filled with sample details. Emails only send once Resend is set up.</p>
      <div className="mail-tabs" role="tablist">{emailTypes.map((e) => <button key={e.kind} type="button" role="tab" aria-selected={kind === e.kind} onClick={() => setKind(e.kind)}>{e.name}</button>)}</div>
      <p className="mail-when"><strong>When it sends:</strong> {current.when}</p>
      {error && <p role="alert">{error}</p>}
      {mail && <><p className="mail-subject"><strong>Subject:</strong> {mail.subject}</p><iframe className="mail-frame" title={`${current.name} email preview`} srcDoc={mail.html} /></>}
      {!mail && !error && <p>Loading...</p>}
    </>
  );
}

type View = "orders" | "discounts" | "carts" | "reviews" | "settings" | "advanced" | "emails" | "products" | "pages" | "text" | `product:${string}`;

export default function AdminPanel({ orders, products, settings, discounts, carts, reviews, pages, site }: { orders: Order[]; products: ProductRecord[]; settings: StoreSettings; discounts: DiscountCode[]; carts: SavedCart[]; reviews: StoredReview[]; pages: PageRecord[]; site: SiteContent }) {
  const [view, setViewState] = useState<View>("orders");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fromHash = () => { const h = decodeURIComponent(window.location.hash.slice(1)); if (h) setViewState(h as View); };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const go = (next: View) => { setViewState(next); setMenuOpen(false); window.history.replaceState(null, "", `#${next}`); window.scrollTo({ top: 0 }); };
  const openCarts = carts.filter((c) => c.status === "open").length;
  const label = view.startsWith("product:") ? products.find((p) => `product:${p.id}` === view)?.name ?? "Product" : { orders: "Orders", discounts: "Discounts", carts: "Abandoned carts", reviews: "Reviews", settings: "Settings", advanced: "Advanced", emails: "Emails", products: "All products", pages: "Pages", text: "Site text" }[view as string] ?? "Admin";
  const item = (v: View, text: string, count?: number) => (
    <button type="button" key={v} className="side-item" aria-current={view === v ? "page" : undefined} onClick={() => go(v)}><span>{text}</span>{count !== undefined && count > 0 && <em>{count}</em>}</button>
  );

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="side-top">
          <strong className="side-brand">{settings.brand.name}</strong>
          <button type="button" className="side-toggle" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>{menuOpen ? "Close" : `Menu: ${label}`}</button>
        </div>
        <nav className={menuOpen ? "side-nav is-open" : "side-nav"} aria-label="Admin">
          <p className="side-group">Sales</p>
          {item("orders", "Orders", orders.length)}
          {item("discounts", "Discounts", discounts.length)}
          {item("carts", "Abandoned carts", openCarts)}
          {item("reviews", "Reviews", reviews.filter((r) => r.status === "pending").length)}
          <p className="side-group">Products and pages</p>
          {item("products", "All products")}
          {products.map((p) => item(`product:${p.id}`, p.published === false ? `${p.name} (hidden)` : p.name))}
          {item("pages", "Pages")}
          {item("text", "Site text")}
          <p className="side-group">Store</p>
          {item("settings", "Settings")}
          {item("emails", "Emails")}
          {item("advanced", "Advanced")}
          <a className="side-item side-out" href="/" target="_blank" rel="noopener"><span>View the live site</span></a>
        </nav>
      </aside>
      <main className="admin-content">
        <h1 className="admin-h1">{label}</h1>
        <div hidden={view !== "orders"}>{orders.length ? orders.map((order) => <OrderCard key={order.id} order={order} brand={settings.brand.name} />) : <p>No orders yet. They show here as soon as someone checks out.</p>}</div>
        <div hidden={view !== "discounts"}><DiscountsTab discounts={discounts} /></div>
        <div hidden={view !== "carts"}><CartsTab carts={carts} /></div>
        <div hidden={view !== "reviews"}><ReviewsTab reviews={reviews} /></div>
        <div hidden={view !== "products"}><ProductsTab products={products} /></div>
        <div hidden={view !== "pages"}><PagesTab pages={pages} /></div>
        <div hidden={view !== "text"}><SiteTextTab saved={site.saved} faqs={site.faqs} productFaqs={site.productFaqs} /></div>
        <div hidden={view !== "settings"}><SettingsTab settings={settings} /></div>
        {products.map((product) => (
          <div key={product.id} hidden={view !== `product:${product.id}`}>
            <p className="ed-intro">Change the words, prices and photos, then press <strong>Save changes</strong>. The live page updates straight away. Prices are in naira.</p>
            <ProductEditor product={product} />
          </div>
        ))}
        <div hidden={view !== "emails"}>{view === "emails" && <EmailsTab />}</div>
        <div hidden={view !== "advanced"}>
          <p className="admin-note">The raw text behind the store, for developers. Most things are easier in the Products pages and Settings.</p>
          <JsonEditor label="All store settings" storeKey="settings" initial={settings} />
          {products.map((product) => <JsonEditor key={product.id} label={`Product: ${product.name}`} storeKey={`product:${product.id}`} initial={product} />)}
        </div>
      </main>
    </div>
  );
}
