"use client";

import { useMemo, useState } from "react";
import type { Order } from "../../lib/orders";
import OrderCard, { orderTime } from "./OrderCard";

type Tab = "paid" | "shipped" | "delivered" | "cancelled" | "pending" | "all";
type Range = "any" | "today" | "yesterday" | "week" | "month" | "custom";
type Sort = "newest" | "oldest" | "highest" | "lowest";

const TABS: { id: Tab; label: string; empty: string }[] = [
  { id: "paid", label: "New", empty: "No new orders. Paid orders that you have not shipped yet show here." },
  { id: "shipped", label: "Shipped", empty: "Nothing is on its way right now." },
  { id: "delivered", label: "Delivered", empty: "No delivered orders yet." },
  { id: "cancelled", label: "Cancelled", empty: "No cancelled orders." },
  { id: "pending", label: "Unpaid", empty: "No unpaid attempts. These are people who reached the payment page and did not finish." },
  { id: "all", label: "All", empty: "No orders yet. They show here as soon as someone pays." },
];

const RANGES: { id: Range; label: string }[] = [
  { id: "any", label: "Any date" }, { id: "today", label: "Today" }, { id: "yesterday", label: "Yesterday" },
  { id: "week", label: "Last 7 days" }, { id: "month", label: "Last 30 days" }, { id: "custom", label: "Pick dates" },
];

const SORTS: { id: Sort; label: string }[] = [
  { id: "newest", label: "Newest first" }, { id: "oldest", label: "Oldest first" }, { id: "highest", label: "Highest value" }, { id: "lowest", label: "Lowest value" },
];

/** A calendar day in Lagos as YYYY-MM-DD, so "today" means today for the shop. */
const day = (date: Date) => date.toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
const daysAgo = (count: number) => day(new Date(Date.now() - count * 86_400_000));

function inRange(order: Order, range: Range, from: string, to: string) {
  if (range === "any") return true;
  const placed = day(new Date(orderTime(order)));
  if (range === "today") return placed === day(new Date());
  if (range === "yesterday") return placed === daysAgo(1);
  if (range === "week") return placed >= daysAgo(6);
  if (range === "month") return placed >= daysAgo(29);
  return (!from || placed >= from) && (!to || placed <= to);
}

export default function OrdersTab({ orders, brand }: { orders: Order[]; brand: string }) {
  const [tab, setTab] = useState<Tab>("paid");
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<Range>("any");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<Sort>("newest");

  const counts = useMemo(() => {
    const result: Record<Tab, number> = { paid: 0, shipped: 0, delivered: 0, cancelled: 0, pending: 0, all: orders.length };
    for (const order of orders) result[order.status] += 1;
    return result;
  }, [orders]);

  const shown = useMemo(() => {
    const text = query.trim().toLowerCase();
    const digits = text.replace(/\D/g, "");
    const list = orders.filter((order) => {
      if (tab !== "all" && order.status !== tab) return false;
      if (!inRange(order, range, from, to)) return false;
      if (!text) return true;
      return order.number.toLowerCase().includes(text) || order.name.toLowerCase().includes(text) || order.email.toLowerCase().includes(text)
        || (digits.length >= 3 && order.phone.replace(/\D/g, "").includes(digits));
    });
    const time = (order: Order) => new Date(orderTime(order)).getTime();
    return list.sort((a, b) => sort === "oldest" ? time(a) - time(b) : sort === "highest" ? b.totalKobo - a.totalKobo : sort === "lowest" ? a.totalKobo - b.totalKobo : time(b) - time(a));
  }, [orders, tab, query, range, from, to, sort]);

  const filtered = query.trim() !== "" || range !== "any";
  const current = TABS.find((item) => item.id === tab)!;
  const clear = () => { setQuery(""); setRange("any"); setFrom(""); setTo(""); };

  return (
    <div className="orders-tab">
      <p className="orders-record">Sold something on WhatsApp or in person? <a href="#record">Record a sale</a> so it counts in Insights and stock.</p>
      <div className="orders-tabs" role="tablist" aria-label="Order status">
        {TABS.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)}>
            {item.label} <em>{counts[item.id]}</em>
          </button>
        ))}
      </div>

      <div className="orders-filters">
        <label className="orders-search">Search
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Order number, name, phone or email" />
        </label>
        <label>Date
          <select value={range} onChange={(e) => setRange(e.target.value as Range)}>{RANGES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</select>
        </label>
        {range === "custom" && (
          <>
            <label>From<input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} /></label>
            <label>To<input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} /></label>
          </>
        )}
        <label>Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>{SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
        </label>
      </div>

      <p className="orders-count" role="status">
        Showing {shown.length} of {tab === "all" ? orders.length : counts[tab]}{filtered && <> · <button type="button" onClick={clear}>Clear filters</button></>}
      </p>

      {tab === "pending" && <p className="orders-note">These people reached the payment page and have not paid. They are not orders yet, and if they pay later they move to New.</p>}

      {shown.length ? shown.map((order) => <OrderCard key={order.id} order={order} brand={brand} />) : <p className="orders-empty">{filtered ? "No orders match these filters." : current.empty}</p>}
    </div>
  );
}
