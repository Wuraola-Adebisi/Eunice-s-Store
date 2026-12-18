"use client";

import { useMemo, useState } from "react";
import type { Sale } from "../../lib/insights";
import type { SavedCart } from "../../lib/carts";
import type { ProductRecord } from "../../lib/cms";
import { sourceLabel } from "../../lib/sources";
import type { VisitRow } from "../../lib/visits";
import InsightsTraffic from "./InsightsTraffic";

type Period = "month" | "lastMonth" | "7" | "30" | "year" | "all";
const PERIODS: [Period, string][] = [["month", "This month"], ["lastMonth", "Last month"], ["7", "Last 7 days"], ["30", "Last 30 days"], ["year", "This year"], ["all", "All time"]];

const TZ = "Africa/Lagos";
const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(kobo / 100);
const count = (n: number) => new Intl.NumberFormat("en-NG").format(n);
/** The calendar day in Lagos, as YYYY-MM-DD. */
const lagosDay = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TZ });
const soldAt = (sale: Sale) => sale.paidAt ?? sale.createdAt;

/** First and last Lagos day (inclusive) of a period. */
function range(period: Period, today: string): [string, string] {
  const [y, m] = today.split("-").map(Number);
  const pad = (n: number) => String(n).padStart(2, "0");
  const minus = (days: number) => { const d = new Date(`${today}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - days); return d.toISOString().slice(0, 10); };
  if (period === "month") return [`${y}-${pad(m)}-01`, today];
  if (period === "lastMonth") { const ly = m === 1 ? y - 1 : y; const lm = m === 1 ? 12 : m - 1; const end = new Date(Date.UTC(ly, lm, 0)).toISOString().slice(0, 10); return [`${ly}-${pad(lm)}-01`, end]; }
  if (period === "7") return [minus(6), today];
  if (period === "30") return [minus(29), today];
  if (period === "year") return [`${y}-01-01`, today];
  return ["0000-01-01", today];
}

/** One customer, matched by phone number first, then email. */
const customerKey = (sale: Sale) => (sale.phone.replace(/\D/g, "").slice(-10) || sale.email.trim().toLowerCase());

function csv(rows: (string | number)[][]) {
  return rows.map((row) => row.map((cell) => { const text = String(cell ?? ""); return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; }).join(",")).join("\n");
}
function download(name: string, rows: (string | number)[][]) {
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv(rows)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** A ranked list with a bar for each row. One series, so no legend; the numbers are written out. */
function Ranked({ rows, empty }: { rows: { label: string; value: number; display: string; sub?: string }[]; empty: string }) {
  if (rows.length === 0) return <p className="ins-empty">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ol className="ins-ranked">
      {rows.map((row) => (
        <li key={row.label} title={`${row.label}: ${row.display}${row.sub ? `, ${row.sub}` : ""}`}>
          <div className="ins-ranked-text"><span>{row.label}</span><strong>{row.display}</strong></div>
          <div className="ins-bar" aria-hidden="true"><i style={{ width: `${Math.max(2, (row.value / max) * 100)}%` }} /></div>
          {row.sub && <small>{row.sub}</small>}
        </li>
      ))}
    </ol>
  );
}

export default function InsightsTab({ sales, carts, products, visits }: { sales: Sale[]; carts: SavedCart[]; products: ProductRecord[]; visits: VisitRow[] }) {
  const [period, setPeriod] = useState<Period>("month");
  const [repeatOnly, setRepeatOnly] = useState(false);
  const today = lagosDay(new Date().toISOString());
  const [from, to] = range(period, today);

  const data = useMemo(() => {
    const inRange = (iso: string) => { const day = lagosDay(iso); return day >= from && day <= to; };
    const periodSales = sales.filter((s) => inRange(soldAt(s)));
    const revenue = periodSales.reduce((t, s) => t + s.totalKobo, 0);
    const units = periodSales.reduce((t, s) => t + s.items.reduce((u, i) => u + i.quantity, 0), 0);
    const discounts = periodSales.reduce((t, s) => t + s.discountKobo, 0);

    // Customers across all time, so "returning" means they had bought before this period.
    const firstOrder = new Map<string, string>();
    for (const s of [...sales].reverse()) { const k = customerKey(s); if (!firstOrder.has(k)) firstOrder.set(k, soldAt(s)); }
    const periodCustomers = new Set(periodSales.map(customerKey));
    const returning = [...periodCustomers].filter((k) => !inRange(firstOrder.get(k)!)).length;

    // Sales per day, or per month when the period is long.
    const byMonth = period === "year" || period === "all";
    const bucket = (iso: string) => (byMonth ? lagosDay(iso).slice(0, 7) : lagosDay(iso));
    const series = new Map<string, number>();
    if (!byMonth) { const d = new Date(`${from}T12:00:00Z`); while (d.toISOString().slice(0, 10) <= to) { series.set(d.toISOString().slice(0, 10), 0); d.setUTCDate(d.getUTCDate() + 1); } }
    for (const s of [...periodSales].reverse()) series.set(bucket(soldAt(s)), (series.get(bucket(soldAt(s))) ?? 0) + s.totalKobo);

    // Products, options and pack sizes.
    const productStats = new Map<string, { name: string; units: number; orders: number; revenue: number }>();
    const optionStats = new Map<string, number>();
    const packStats = new Map<number, number>();
    let freeUnits = 0;
    for (const s of periodSales) {
      for (const item of s.items) {
        const p = productStats.get(item.productId) ?? { name: item.name, units: 0, orders: 0, revenue: 0 };
        p.units += item.quantity; p.orders += 1; p.revenue += item.totalKobo; productStats.set(item.productId, p);
        const opts = Object.entries(item.options ?? {}).map(([k, v]) => `${k}: ${v}`).join(", ");
        if (opts) optionStats.set(`${item.name} (${opts})`, (optionStats.get(`${item.name} (${opts})`) ?? 0) + item.quantity);
        packStats.set(item.quantity, (packStats.get(item.quantity) ?? 0) + 1);
        freeUnits += item.freeUnits ?? 0;
      }
    }

    // Discount codes and where orders went.
    const codes = new Map<string, { orders: number; given: number; revenue: number }>();
    const states = new Map<string, number>();
    const sources = new Map<string, { orders: number; revenue: number }>();
    let park = 0;
    for (const s of periodSales) {
      const src = sources.get(s.source) ?? { orders: 0, revenue: 0 }; src.orders += 1; src.revenue += s.totalKobo; sources.set(s.source, src);
      if (s.discountCode) { const c = codes.get(s.discountCode) ?? { orders: 0, given: 0, revenue: 0 }; c.orders += 1; c.given += s.discountKobo; c.revenue += s.totalKobo; codes.set(s.discountCode, c); }
      const state = (s.state || s.city || "Not given").trim();
      states.set(state, (states.get(state) ?? 0) + 1);
      if (s.deliveryType === "park") park += 1;
    }

    // Abandoned carts started in the period.
    const periodCarts = carts.filter((c) => inRange(c.createdAt));
    const left = new Map<string, number>();
    for (const c of periodCarts.filter((c) => c.status !== "recovered")) for (const item of c.items) left.set(item.productId, (left.get(item.productId) ?? 0) + item.quantity);
    const recovered = periodCarts.filter((c) => c.status === "recovered").length;
    const openValue = periodCarts.filter((c) => c.status === "open").reduce((t, c) => t + c.totalKobo, 0);

    // Customer list, all time.
    const customers = new Map<string, { name: string; phone: string; email: string; orders: number; spent: number; first: string; last: string; state: string }>();
    for (const s of sales) {
      const k = customerKey(s);
      const c = customers.get(k) ?? { name: s.name, phone: s.phone, email: s.email, orders: 0, spent: 0, first: soldAt(s), last: soldAt(s), state: s.state || s.city || "" };
      c.orders += 1; c.spent += s.totalKobo;
      if (soldAt(s) < c.first) c.first = soldAt(s);
      if (soldAt(s) > c.last) { c.last = soldAt(s); c.name = s.name; c.email = s.email; c.phone = s.phone; }
      customers.set(k, c);
    }
    const allCustomers = [...customers.values()].sort((a, b) => b.spent - a.spent);
    const repeatCustomers = allCustomers.filter((c) => c.orders > 1);

    return {
      periodSales, revenue, units, discounts, customersInPeriod: periodCustomers.size, returning,
      series: [...series.entries()].sort(([a], [b]) => a.localeCompare(b)), byMonth,
      products: [...productStats.entries()].map(([id, p]) => ({ id, ...p })).sort((a, b) => b.revenue - a.revenue),
      options: [...optionStats.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10),
      packs: [...packStats.entries()].sort((a, b) => a[0] - b[0]), freeUnits,
      codes: [...codes.entries()].sort((a, b) => b[1].orders - a[1].orders),
      states: [...states.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8), park,
      sources: [...sources.entries()].sort((a, b) => b[1].revenue - a[1].revenue),
      carts: { started: periodCarts.length, recovered, openValue, left: [...left.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8) },
      allCustomers, repeatCustomers,
    };
  }, [sales, carts, period, from, to]);

  const productName = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const orders = data.periodSales.length;
  const shownCustomers = (repeatOnly ? data.repeatCustomers : data.allCustomers).slice(0, 50);
  const maxDay = Math.max(...data.series.map(([, v]) => v), 1);
  const best = data.products[0];

  const exportOrders = () => download(`orders-${from}-to-${to}.csv`, [
    ["Order", "Date", "Status", "Came in through", "Customer", "Phone", "Email", "State", "City", "Delivery", "Items", "Discount code", "Discount (NGN)", "Delivery fee (NGN)", "Total (NGN)"],
    ...data.periodSales.map((s) => [s.number, lagosDay(soldAt(s)), s.status, sourceLabel(s.source), s.name, s.phone, s.email, s.state ?? "", s.city ?? "", s.deliveryType,
      s.items.map((i) => `${i.quantity} x ${i.name}${Object.keys(i.options ?? {}).length ? ` (${Object.values(i.options).join(", ")})` : ""}`).join("; "),
      s.discountCode ?? "", s.discountKobo / 100, s.deliveryFeeKobo / 100, s.totalKobo / 100]),
  ]);
  const exportCustomers = () => download(`customers-${today}.csv`, [
    ["Name", "Phone", "Email", "State", "Orders", "Total spent (NGN)", "First order", "Last order"],
    ...data.allCustomers.map((c) => [c.name, c.phone, c.email, c.state, c.orders, c.spent / 100, lagosDay(c.first), lagosDay(c.last)]),
  ]);

  return (
    <div className="ins">
      <div className="ins-filters" role="group" aria-label="Period">
        {PERIODS.map(([value, label]) => <button key={value} type="button" aria-pressed={period === value} onClick={() => setPeriod(value)}>{label}</button>)}
      </div>

      <div className="ins-tiles">
        <div className="ins-tile"><span>Sales</span><strong>{naira(data.revenue)}</strong><small>{count(orders)} {orders === 1 ? "order" : "orders"}</small></div>
        <div className="ins-tile"><span>Average order</span><strong>{orders ? naira(data.revenue / orders) : "None yet"}</strong><small>{count(data.units)} items sold</small></div>
        <div className="ins-tile"><span>Customers</span><strong>{count(data.customersInPeriod)}</strong><small>{count(data.returning)} had bought before</small></div>
        <div className="ins-tile"><span>Bestseller</span><strong className="ins-tile-name">{best ? best.name : "None yet"}</strong><small>{best ? `${count(best.units)} sold, ${naira(best.revenue)}` : "No sales in this period"}</small></div>
      </div>

      <section className="admin-card">
        <h2>Sales {data.byMonth ? "by month" : "by day"}</h2>
        {orders === 0 ? <p className="ins-empty">No paid orders in this period.</p> : (
          <div className="ins-chart" role="img" aria-label={`Sales ${data.byMonth ? "by month" : "by day"}, ${naira(data.revenue)} in total`}>
            {data.series.map(([day, value]) => (
              <div key={day} className="ins-col" title={`${data.byMonth ? day : shortDate(`${day}T12:00:00Z`)}: ${naira(value)}`}>
                <i style={{ height: value ? `${Math.max(3, (value / maxDay) * 100)}%` : "0" }} />
              </div>
            ))}
          </div>
        )}
        {orders > 0 && <p className="ins-axis"><span>{data.byMonth ? data.series[0]?.[0] : shortDate(`${from}T12:00:00Z`)}</span><span>Highest: {naira(maxDay)}</span><span>{data.byMonth ? data.series.at(-1)?.[0] : shortDate(`${to}T12:00:00Z`)}</span></p>}
      </section>

      <InsightsTraffic sales={data.periodSales} visits={visits.filter((v) => v.day >= from && v.day <= to)} products={products} />

      <div className="ins-grid">
        <section className="admin-card">
          <h2>Bestsellers</h2>
          <Ranked empty="No sales in this period." rows={data.products.map((p) => ({ label: p.name, value: p.revenue, display: naira(p.revenue), sub: `${count(p.units)} sold in ${count(p.orders)} ${p.orders === 1 ? "order" : "orders"}` }))} />
        </section>
        <section className="admin-card">
          <h2>Colours and sizes sold</h2>
          <Ranked empty="No options sold in this period." rows={data.options.map(([label, units]) => ({ label, value: units, display: `${count(units)} sold` }))} />
        </section>
        <section className="admin-card">
          <h2>How many per order</h2>
          <Ranked empty="No sales in this period." rows={data.packs.map(([qty, lines]) => ({ label: qty === 1 ? "Bought 1" : `Bought ${qty} together`, value: lines, display: `${count(lines)} ${lines === 1 ? "time" : "times"}` }))} />
          {data.freeUnits > 0 && <p className="ins-note">{count(data.freeUnits)} free {data.freeUnits === 1 ? "unit was" : "units were"} given in pack deals.</p>}
        </section>
        <section className="admin-card">
          <h2>Discount codes</h2>
          <Ranked empty="No codes used in this period." rows={data.codes.map(([code, c]) => ({ label: code, value: c.orders, display: `${count(c.orders)} ${c.orders === 1 ? "order" : "orders"}`, sub: `${naira(c.given)} off, ${naira(c.revenue)} in sales` }))} />
          {data.discounts > 0 && <p className="ins-note">{naira(data.discounts)} given in discounts in total.</p>}
        </section>
        <section className="admin-card">
          <h2>Where orders went</h2>
          <Ranked empty="No sales in this period." rows={data.states.map(([state, n]) => ({ label: state, value: n, display: `${count(n)} ${n === 1 ? "order" : "orders"}` }))} />
          {orders > 0 && <p className="ins-note">{count(data.park)} park pickup, {count(orders - data.park)} home delivery.</p>}
        </section>
        <section className="admin-card">
          <h2>How orders came in</h2>
          <Ranked empty="No sales in this period." rows={data.sources.map(([source, c]) => ({ label: sourceLabel(source), value: c.revenue, display: naira(c.revenue), sub: `${count(c.orders)} ${c.orders === 1 ? "order" : "orders"}` }))} />
          <p className="ins-note">Website orders come from checkout. The rest are sales you recorded in Record a sale.</p>
        </section>
        <section className="admin-card">
          <h2>Left in abandoned carts</h2>
          <Ranked empty="No abandoned carts in this period." rows={data.carts.left.map(([id, units]) => ({ label: productName(id), value: units, display: `${count(units)} left` }))} />
          {data.carts.started > 0 && <p className="ins-note">{count(data.carts.started)} carts saved, {count(data.carts.recovered)} later bought. {naira(data.carts.openValue)} still waiting. Only carts where the shopper typed an email at checkout are saved.</p>}
        </section>
      </div>

      <section className="admin-card">
        <div className="ins-head">
          <h2>Customers</h2>
          <label className="admin-check"><input type="checkbox" checked={repeatOnly} onChange={(e) => setRepeatOnly(e.target.checked)} /> Repeat customers only ({count(data.repeatCustomers.length)})</label>
          <span className="ins-head-actions"><button type="button" onClick={exportCustomers}>Download customers (CSV)</button><button type="button" onClick={exportOrders}>Download orders in this period (CSV)</button></span>
        </div>
        <p className="ins-note">All time, highest spend first. The same phone number counts as one customer.{data.allCustomers.length > 0 && ` ${Math.round((data.repeatCustomers.length / data.allCustomers.length) * 100)}% have ordered more than once.`}</p>
        {shownCustomers.length === 0 ? <p className="ins-empty">{repeatOnly ? "No repeat customers yet." : "No customers yet."}</p> : (
          <div className="ins-table-wrap">
            <table className="ins-table">
              <thead><tr><th>Customer</th><th>Orders</th><th>Spent</th><th>Last order</th><th>State</th></tr></thead>
              <tbody>
                {shownCustomers.map((c) => (
                  <tr key={`${c.phone}-${c.email}`}>
                    <td><strong>{c.name}</strong><small><a href={`tel:${c.phone}`}>{c.phone}</a>{c.email && ` · ${c.email}`}</small></td>
                    <td>{c.orders > 1 ? <span className="ins-repeat">{c.orders}</span> : c.orders}</td>
                    <td>{naira(c.spent)}</td>
                    <td>{shortDate(c.last)}</td>
                    <td>{c.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
