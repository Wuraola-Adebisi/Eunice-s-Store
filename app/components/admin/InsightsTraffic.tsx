"use client";

import { useEffect, useMemo, useState } from "react";
import type { ProductRecord } from "../../lib/cms";
import type { Sale } from "../../lib/insights";
import type { VisitRow } from "../../lib/visits";
import { normaliseSource, visitSourceLabel } from "../../lib/visit-source";

const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(kobo / 100);
const count = (n: number) => new Intl.NumberFormat("en-NG").format(n);
const pct = (part: number, whole: number) => (whole > 0 ? `${((part / whole) * 100).toFixed(part / whole < 0.1 ? 1 : 0)}%` : "");

/** Where you might post a link, with the words that go into it. */
const PLACES = [
  { id: "ig-bio", label: "Instagram bio", source: "instagram", medium: "bio" },
  { id: "ig-post", label: "Instagram post or story", source: "instagram", medium: "post" },
  { id: "ig-ad", label: "Instagram or Facebook ad", source: "facebook", medium: "paid" },
  { id: "tiktok", label: "TikTok bio or video", source: "tiktok", medium: "post" },
  { id: "tiktok-ad", label: "TikTok ad", source: "tiktok", medium: "paid" },
  { id: "wa-status", label: "WhatsApp status", source: "whatsapp", medium: "status" },
  { id: "wa-chat", label: "WhatsApp chat or group", source: "whatsapp", medium: "chat" },
  { id: "x", label: "X (Twitter)", source: "x", medium: "post" },
  { id: "email", label: "Newsletter email", source: "newsletter", medium: "email" },
  { id: "influencer", label: "An influencer", source: "influencer", medium: "partner" },
];

function LinkBuilder({ products }: { products: ProductRecord[] }) {
  const [origin, setOrigin] = useState("");
  const [page, setPage] = useState(products[0]?.id ?? "");
  const [place, setPlace] = useState(PLACES[0].id);
  const [campaign, setCampaign] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setOrigin(window.location.origin), []);
  const chosen = PLACES.find((p) => p.id === place)!;
  const tag = campaign.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const params = new URLSearchParams({ utm_source: normaliseSource(chosen.source), utm_medium: chosen.medium, ...(tag ? { utm_campaign: tag } : {}) });
  const link = `${origin}${page ? `/shop/${page}` : "/"}?${params}`;
  const copy = () => void navigator.clipboard.writeText(link).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  return (
    <section className="admin-card">
      <h2>Make a tracked link</h2>
      <p className="ins-note trf-intro">Use these links when you post, so sales show up under the right place and campaign below. Links without them still work, they just land as &quot;Typed in or unknown&quot; more often, because apps like WhatsApp hide where a visitor came from.</p>
      <div className="admin-form">
        <label>Page<select value={page} onChange={(e) => setPage(e.target.value)}>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}<option value="">Homepage</option></select></label>
        <label>Where you will post it<select value={place} onChange={(e) => setPlace(e.target.value)}>{PLACES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</select></label>
        <label>Campaign name (optional)<input value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="december-sale or tolu-review" maxLength={60} /></label>
      </div>
      <div className="trf-link"><code>{link}</code><button type="button" onClick={copy}>{copied ? "Copied" : "Copy link"}</button></div>
    </section>
  );
}

export default function InsightsTraffic({ sales, visits, products }: { sales: Sale[]; visits: VisitRow[]; products: ProductRecord[] }) {
  const web = useMemo(() => sales.filter((s) => s.source === "website"), [sales]);

  const pages = useMemo(() => {
    const rows = new Map<string, { views: number; adds: number; checkouts: number; orders: number; landedRevenue: number; landedOrders: number }>();
    const row = (id: string) => { let r = rows.get(id); if (!r) { r = { views: 0, adds: 0, checkouts: 0, orders: 0, landedRevenue: 0, landedOrders: 0 }; rows.set(id, r); } return r; };
    for (const v of visits) { const r = row(v.productId); if (v.kind === "view") r.views += v.count; else if (v.kind === "add") r.adds += v.count; else r.checkouts += v.count; }
    for (const s of web) {
      for (const id of new Set(s.items.map((i) => i.productId))) row(id).orders += 1;
      if (s.landing) { const r = row(s.landing); r.landedOrders += 1; r.landedRevenue += s.totalKobo; }
    }
    return [...rows.entries()].map(([id, r]) => ({ id, name: products.find((p) => p.id === id)?.name ?? id, ...r })).sort((a, b) => b.views - a.views || b.orders - a.orders);
  }, [visits, web, products]);

  const sources = useMemo(() => {
    const rows = new Map<string, { visits: number; orders: number; revenue: number }>();
    const row = (id: string) => { let r = rows.get(id); if (!r) { r = { visits: 0, orders: 0, revenue: 0 }; rows.set(id, r); } return r; };
    for (const v of visits) if (v.kind === "view") row(v.source).visits += v.count;
    for (const s of web) { const r = row(s.visitSource ?? "unrecorded"); r.orders += 1; r.revenue += s.totalKobo; }
    return [...rows.entries()].sort((a, b) => b[1].revenue - a[1].revenue || b[1].visits - a[1].visits);
  }, [visits, web]);

  const campaigns = useMemo(() => {
    const rows = new Map<string, { orders: number; revenue: number }>();
    for (const s of web) if (s.visitCampaign) { const r = rows.get(s.visitCampaign) ?? { orders: 0, revenue: 0 }; r.orders += 1; r.revenue += s.totalKobo; rows.set(s.visitCampaign, r); }
    return [...rows.entries()].sort((a, b) => b[1].revenue - a[1].revenue);
  }, [web]);

  const totals = pages.reduce((t, p) => ({ views: t.views + p.views, adds: t.adds + p.adds, checkouts: t.checkouts + p.checkouts }), { views: 0, adds: 0, checkouts: 0 });

  return (
    <>
      <div className="ins-tiles">
        <div className="ins-tile"><span>Product page visits</span><strong>{count(totals.views)}</strong><small>one per visitor per session</small></div>
        <div className="ins-tile"><span>Added to cart</span><strong>{count(totals.adds)}</strong><small>{totals.views ? `${pct(totals.adds, totals.views)} of visits` : "No visits counted yet"}</small></div>
        <div className="ins-tile"><span>Reached payment</span><strong>{count(totals.checkouts)}</strong><small>product lines sent to checkout</small></div>
        <div className="ins-tile"><span>Website orders</span><strong>{count(web.length)}</strong><small>{totals.views ? `${pct(web.length, totals.views)} of visits bought` : "In this period"}</small></div>
      </div>

      <section className="admin-card">
        <h2>Product pages</h2>
        <p className="ins-note trf-intro">How far people get on each page. &quot;Sales that started here&quot; credits the page a buyer first landed on, even if they bought something else. Visits are counted from the day this update went live.</p>
        {pages.length === 0 ? <p className="ins-empty">No visits or website orders in this period yet.</p> : (
          <div className="ins-table-wrap">
            <table className="ins-table trf-table">
              <thead><tr><th>Page</th><th>Visits</th><th>Added to cart</th><th>Reached payment</th><th>Orders</th><th>Sales that started here</th></tr></thead>
              <tbody>
                {pages.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{count(p.views)}</td>
                    <td>{count(p.adds)}<small>{pct(p.adds, p.views)}</small></td>
                    <td>{count(p.checkouts)}</td>
                    <td>{count(p.orders)}<small>{pct(p.orders, p.views)}</small></td>
                    <td>{p.landedOrders ? naira(p.landedRevenue) : "None"}<small>{p.landedOrders ? `${count(p.landedOrders)} ${p.landedOrders === 1 ? "order" : "orders"}` : ""}</small></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="ins-grid">
        <section className="admin-card">
          <h2>Where website visitors came from</h2>
          {sources.length === 0 ? <p className="ins-empty">Nothing counted in this period yet.</p> : (
            <div className="ins-table-wrap">
              <table className="ins-table">
                <thead><tr><th>Came from</th><th>Visits</th><th>Orders</th><th>Sales</th></tr></thead>
                <tbody>
                  {sources.map(([id, r]) => (
                    <tr key={id}><td>{id === "unrecorded" ? "Before tracking started" : visitSourceLabel(id)}</td><td>{count(r.visits)}</td><td>{count(r.orders)}</td><td>{naira(r.revenue)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="admin-card">
          <h2>Campaigns</h2>
          {campaigns.length === 0 ? <p className="ins-empty">No sales from a named campaign in this period. Add a campaign name when you make a tracked link below.</p> : (
            <ol className="ins-ranked">
              {campaigns.map(([name, r]) => {
                const max = campaigns[0][1].revenue || 1;
                return (
                  <li key={name}>
                    <div className="ins-ranked-text"><span>{name}</span><strong>{naira(r.revenue)}</strong></div>
                    <div className="ins-bar" aria-hidden="true"><i style={{ width: `${Math.max(2, (r.revenue / max) * 100)}%` }} /></div>
                    <small>{count(r.orders)} {r.orders === 1 ? "order" : "orders"}</small>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>

      <LinkBuilder products={products} />
    </>
  );
}
