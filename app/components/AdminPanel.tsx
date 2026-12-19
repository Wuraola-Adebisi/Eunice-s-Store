"use client";

import PromoTab from "./admin/PromoTab";
import ReferralsTab from "./admin/ReferralsTab";
import type { Referral, ReferralSettings } from "../lib/referrals";
import type { Promo } from "../lib/promo";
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
import OrdersTab from "./admin/OrdersTab";
import InsightsTab from "./admin/InsightsTab";
import type { Sale } from "../lib/insights";
import StockTab from "./admin/StockTab";
import RecordSaleTab from "./admin/RecordSaleTab";
import type { StockMovement } from "../lib/stock";
import type { VisitRow } from "../lib/visits";
import type { EmailJob } from "../lib/email-automation";
import type { BuyerSummary } from "../lib/audiences";
import SubscribersTab from "./admin/SubscribersTab";
import type { Newsletter, Subscriber } from "../lib/subscribers";
import type { PageRecord } from "../lib/page-types";
import type { StoredReview } from "../lib/reviews";
import { List, Naira, Photo, Text, Check as CheckField } from "./admin/fields";

async function call(url: string, method: string, body: unknown) {
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Request failed");
  return result;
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
        <label>Store name, used in the logo, text, titles and emails<input value={s.brand.name} maxLength={60} onChange={(e) => setS({ ...s, brand: { ...s.brand, name: e.target.value } })} /></label>
        <label className="admin-check"><input type="checkbox" checked={s.freeDelivery} onChange={(e) => setS({ ...s, freeDelivery: e.target.checked })} /> Free delivery on every order and every product page</label>
        <label className="admin-check"><input type="checkbox" checked={s.focusedPages} onChange={(e) => setS({ ...s, focusedPages: e.target.checked })} /> Keep ad pages focused on one product (no menu, no &quot;You may also like&quot;, no links to the homepage or other products)</label>
        <label className="admin-check"><input type="checkbox" checked={s.relatedProducts} onChange={(e) => setS({ ...s, relatedProducts: e.target.checked })} /> Show &quot;You may also like&quot; at the bottom of product pages</label>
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
        <label>Google Search Console code (from the HTML tag option)<input value={s.googleVerification ?? ""} onChange={(e) => setS({ ...s, googleVerification: e.target.value.replace(/.*content="([^"]+)".*/, "$1").trim() })} placeholder="Paste the tag or just its code" /></label>
        <label>Google Analytics measurement ID<input value={s.gaMeasurementId ?? ""} onChange={(e) => setS({ ...s, gaMeasurementId: e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, "") })} placeholder="G-XXXXXXXXXX" /></label>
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

type View = "promo" | "referrals" | "insights" | "stock" | "record" | "orders" | "discounts" | "carts" | "reviews" | "subscribers" | "settings" | "advanced" | "emails" | "products" | "pages" | "text" | `product:${string}`;

export default function AdminPanel({ promo, referralSettings, referrals, orders, products, settings, discounts, carts, reviews, pages, site, subscribers, newsletters, sales, movements, visits, jobs, buyers }: { promo: Promo; referralSettings: ReferralSettings; referrals: Referral[]; sales: Sale[]; movements: StockMovement[]; visits: VisitRow[]; jobs: EmailJob[]; buyers: Record<string, BuyerSummary>; orders: Order[]; products: ProductRecord[]; settings: StoreSettings; discounts: DiscountCode[]; carts: SavedCart[]; reviews: StoredReview[]; pages: PageRecord[]; site: SiteContent; subscribers: Subscriber[]; newsletters: Newsletter[] }) {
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
  const stockAlerts = products.filter((p) => typeof p.stock === "number" && p.published !== false && p.stock <= (typeof p.lowStockAt === "number" ? p.lowStockAt : 5)).length;
  const label = view.startsWith("product:") ? products.find((p) => `product:${p.id}` === view)?.name ?? "Product" : { promo: "Promo banner", referrals: "Referrals", insights: "Insights", stock: "Stock", record: "Record a sale", orders: "Orders", discounts: "Discounts", carts: "Abandoned carts", reviews: "Reviews", subscribers: "Email marketing", settings: "Settings", advanced: "Advanced", emails: "Emails", products: "All products", pages: "Pages", text: "Site text" }[view as string] ?? "Admin";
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
          {item("insights", "Insights")}
          {item("orders", "Orders", orders.filter((o) => o.status === "paid").length)}
          {item("record", "Record a sale")}
          {item("stock", "Stock", stockAlerts)}
          {item("discounts", "Discounts", discounts.length)}
          {item("carts", "Abandoned carts", openCarts)}
          {item("referrals", "Referrals")}
          {item("reviews", "Reviews", reviews.filter((r) => r.status === "pending").length)}
          {item("subscribers", "Email marketing", jobs.filter((j) => j.status === "scheduled").length)}
          <p className="side-group">Products and pages</p>
          {item("products", "All products")}
          {products.map((p) => item(`product:${p.id}`, p.published === false ? `${p.name} (hidden)` : p.name))}
          {item("promo", "Promo banner")}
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
        <div hidden={view !== "insights"}>{view === "insights" && <InsightsTab sales={sales} carts={carts} products={products} visits={visits} />}</div>
        <div hidden={view !== "stock"}>{view === "stock" && <StockTab products={products} sales={sales} movements={movements} />}</div>
        <div hidden={view !== "record"}>{view === "record" && <RecordSaleTab products={products} sales={sales} />}</div>
        <div hidden={view !== "orders"}><OrdersTab orders={orders} brand={settings.brand.name} /></div>
        <div hidden={view !== "discounts"}><DiscountsTab discounts={discounts} /></div>
        <div hidden={view !== "carts"}><CartsTab carts={carts} /></div>
        <div hidden={view !== "reviews"}><ReviewsTab reviews={reviews} /></div>
        <div hidden={view !== "subscribers"}>{view === "subscribers" && <SubscribersTab subscribers={subscribers} newsletters={newsletters} products={products} supportEmail={settings.supportEmail} settings={settings} jobs={jobs} buyers={buyers} />}</div>
        <div hidden={view !== "products"}><ProductsTab products={products} /></div>
        <div hidden={view !== "referrals"}><ReferralsTab settings={referralSettings} referrals={referrals} /></div>
        <div hidden={view !== "promo"}><PromoTab promo={promo} /></div>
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
