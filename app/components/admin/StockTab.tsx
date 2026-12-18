"use client";

import { useMemo, useState } from "react";
import type { ProductRecord } from "../../lib/cms";
import type { Sale } from "../../lib/insights";
import type { StockMovement, StockReason } from "../../lib/stock";
import { adminCall, reloadTo } from "./adminApi";

const TZ = "Africa/Lagos";
const DEFAULT_WARN = 5;
const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(kobo / 100);
const count = (n: number) => new Intl.NumberFormat("en-NG").format(n);
const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: TZ });
const lagosDay = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));

const REASONS: Record<StockReason, string> = { sale: "Sold", return: "Back from a cancelled order", restock: "New stock in", count: "Recount", damaged: "Damaged or lost" };

type Action = "restock" | "damaged" | "count" | "warnAt";
const ACTIONS: { id: Action; label: string; units: string; placeholder: string }[] = [
  { id: "restock", label: "Add stock", units: "Units that came in", placeholder: "Supplier or batch, optional" },
  { id: "damaged", label: "Remove damaged", units: "Units to take off", placeholder: "What happened, optional" },
  { id: "count", label: "Correct count", units: "Units you have now", placeholder: "Why it changed, optional" },
  { id: "warnAt", label: "Warning level", units: "Email me at this many left", placeholder: "" },
];

function csv(rows: (string | number)[][]) {
  return rows.map((row) => row.map((cell) => { const text = String(cell ?? ""); return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; }).join(",")).join("\n");
}
function download(name: string, rows: (string | number)[][]) {
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv(rows)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ProductStock({ product, sold30 }: { product: ProductRecord; sold30: number }) {
  const [open, setOpen] = useState<Action | null>(null);
  const [units, setUnits] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const counted = typeof product.stock === "number";
  const stock = product.stock ?? 0;
  const warnAt = typeof product.lowStockAt === "number" ? product.lowStockAt : DEFAULT_WARN;
  const status = !counted ? "none" : stock === 0 ? "out" : stock <= warnAt ? "low" : "ok";
  const perDay = sold30 / 30;
  const daysLeft = counted && stock > 0 && perDay > 0 ? Math.round(stock / perDay) : null;
  const action = ACTIONS.find((a) => a.id === open);

  const start = (id: Action) => { setOpen(open === id ? null : id); setUnits(id === "count" ? String(counted ? stock : "") : id === "warnAt" ? String(warnAt) : ""); setNote(""); setMsg(""); };
  async function save() {
    if (!open || units === "") return setMsg("Enter a number.");
    setBusy(true);
    try { await adminCall("/api/admin/stock", "POST", { productId: product.id, action: open, units: Number(units), note }); reloadTo("stock"); }
    catch (e) { setMsg((e as Error).message); setBusy(false); }
  }

  return (
    <article className={`stk-item is-${status}`}>
      <div className="stk-top">
        <div className="stk-name"><strong>{product.name}</strong>{product.published === false && <small>Hidden</small>}</div>
        <div className="stk-count">
          {counted ? <><strong>{count(stock)}</strong><span>{stock === 1 ? "unit" : "units"}</span></> : <span>Not counted</span>}
          {status === "out" && <em className="stk-flag">Sold out</em>}
          {status === "low" && <em className="stk-flag">Low</em>}
        </div>
      </div>
      <p className="stk-meta">
        {sold30 > 0 ? `${count(sold30)} sold in the last 30 days` : "None sold in the last 30 days"}
        {daysLeft !== null && ` · at this pace it lasts about ${count(daysLeft)} ${daysLeft === 1 ? "day" : "days"}`}
        {counted && ` · email at ${count(warnAt)} left`}
      </p>
      <div className="stk-actions">
        {(counted ? ACTIONS : ACTIONS.filter((a) => a.id === "count")).map((a) => (
          <button key={a.id} type="button" aria-expanded={open === a.id} onClick={() => start(a.id)}>{!counted && a.id === "count" ? "Start counting" : a.label}</button>
        ))}
      </div>
      {action && (
        <div className="stk-form">
          <label>{!counted && action.id === "count" ? "Units you have now" : action.units}<input type="number" inputMode="numeric" min={0} value={units} onChange={(e) => setUnits(e.target.value)} autoFocus /></label>
          {action.id !== "warnAt" && <label className="stk-note">Note<input value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} placeholder={action.placeholder} /></label>}
          <button type="button" className="stk-save" disabled={busy} onClick={save}>{busy ? "Saving..." : "Save"}</button>
          {action.id === "restock" && units !== "" && Number(units) > 0 && <p className="stk-hint">New count will be {count(stock + Number(units))}.</p>}
          {action.id === "damaged" && units !== "" && Number(units) > 0 && <p className="stk-hint">New count will be {count(Math.max(0, stock - Number(units)))}.</p>}
        </div>
      )}
      {msg && <p role="status" className="stk-msg">{msg}</p>}
    </article>
  );
}

export default function StockTab({ products, sales, movements }: { products: ProductRecord[]; sales: Sale[]; movements: StockMovement[] }) {
  const [filter, setFilter] = useState("all");

  const sold30 = useMemo(() => {
    const since = Date.now() - 30 * 86_400_000;
    const units = new Map<string, number>();
    for (const sale of sales) {
      if (new Date(sale.paidAt ?? sale.createdAt).getTime() < since) continue;
      for (const item of sale.items) units.set(item.productId, (units.get(item.productId) ?? 0) + item.quantity);
    }
    return units;
  }, [sales]);

  const counted = products.filter((p) => typeof p.stock === "number");
  const warn = (p: ProductRecord) => (typeof p.lowStockAt === "number" ? p.lowStockAt : DEFAULT_WARN);
  const out = counted.filter((p) => p.stock === 0).length;
  const low = counted.filter((p) => (p.stock as number) > 0 && (p.stock as number) <= warn(p)).length;
  const value = counted.reduce((sum, p) => sum + (p.stock as number) * p.priceKobo, 0);
  // Sold out first, then low, then the rest by name. Products that are not counted go last.
  const rank = (p: ProductRecord) => (typeof p.stock !== "number" ? 3 : p.stock === 0 ? 0 : p.stock <= warn(p) ? 1 : 2);
  const ordered = [...products].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  const log = filter === "all" ? movements : movements.filter((m) => m.productId === filter);

  const exportLog = () => download(`stock-log-${lagosDay(new Date().toISOString())}.csv`, [
    ["Date", "Product", "Change", "Count after", "Reason", "Order", "Note"],
    ...log.map((m) => [lagosDay(m.createdAt), m.productName, m.change, m.stockAfter, REASONS[m.reason] ?? m.reason, m.orderNumber ?? "", m.note ?? ""]),
  ]);

  return (
    <div className="ins">
      <div className="ins-tiles">
        <div className="ins-tile"><span>Counted products</span><strong>{count(counted.length)}</strong><small>of {count(products.length)}</small></div>
        <div className="ins-tile"><span>Running low</span><strong>{count(low)}</strong><small>at or under their warning level</small></div>
        <div className="ins-tile"><span>Sold out</span><strong>{count(out)}</strong><small>shown as sold out on the site</small></div>
        <div className="ins-tile"><span>Stock value</span><strong>{naira(value)}</strong><small>at today&apos;s selling prices</small></div>
      </div>

      <section className="admin-card">
        <h2>Products</h2>
        <p className="ins-note stk-intro">Website orders and sales you record take units off on their own. A cancelled paid order puts them back. You get an email when a product drops to its warning level and when it sells out.</p>
        <div className="stk-list">{ordered.map((p) => <ProductStock key={p.id} product={p} sold30={sold30.get(p.id) ?? 0} />)}</div>
      </section>

      <section className="admin-card">
        <div className="ins-head">
          <h2>Stock log</h2>
          <label className="stk-filter">Product
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All products</option>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <span className="ins-head-actions"><button type="button" onClick={exportLog} disabled={!log.length}>Download log (CSV)</button></span>
        </div>
        {log.length === 0 ? <p className="ins-empty stk-intro">No stock changes yet. Every sale, restock and recount will show here.</p> : (
          <div className="ins-table-wrap">
            <table className="ins-table stk-table">
              <thead><tr><th>When</th><th>Product</th><th>Change</th><th>Left</th><th>Why</th></tr></thead>
              <tbody>
                {log.slice(0, 200).map((m) => (
                  <tr key={m.id}>
                    <td>{when(m.createdAt)}</td>
                    <td>{m.productName}</td>
                    <td className={m.change > 0 ? "stk-up" : m.change < 0 ? "stk-down" : ""}>{m.change > 0 ? `+${count(m.change)}` : count(m.change)}</td>
                    <td>{count(m.stockAfter)}</td>
                    <td>{REASONS[m.reason] ?? m.reason}<small>{[m.orderNumber, m.note].filter(Boolean).join(" · ")}</small></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {log.length > 200 && <p className="ins-note">Showing the latest 200. The download has all {count(log.length)}.</p>}
      </section>
    </div>
  );
}
