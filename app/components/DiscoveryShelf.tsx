"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { useStoreData, type ClientProduct } from "./StoreData";
import { recentIds, recommend } from "../lib/recommend";
import { gaEvent } from "../lib/analytics";

type Tab = { id: string; label: string; items: ClientProduct[] };

/**
 * A shelf of products with tabs, to help people find their next favourite: picked for you (from what they looked at),
 * bestsellers, new in and a price tab. Tabs with nothing in them hide themselves.
 */
export default function DiscoveryShelf({ title, lead, exclude = [], showRecent = true }: { title: string; lead?: string; exclude?: string[]; showRecent?: boolean }) {
  const { products } = useStoreData();
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { setRecent(recentIds()); }, []);

  const tabs = useMemo<Tab[]>(() => {
    const live = products.filter((p) => p.published !== false && !p.noPromo && !exclude.includes(p.id));
    const viewed = recent.map((id) => live.find((p) => p.id === id)).filter((p): p is ClientProduct => !!p);
    const prices = live.map((p) => p.priceKobo).sort((a, b) => a - b);
    // A round price line under which about half the shop sits, for example ₦30,000.
    const mid = prices[Math.floor(prices.length / 2)] ?? 0;
    const line = Math.max(500000, Math.ceil(mid / 1000000) * 1000000);
    const list: Tab[] = [
      { id: "for-you", label: "Picked for you", items: viewed.length ? recommend(live, { like: viewed.slice(0, 3), limit: 8 }) : [] },
      { id: "best", label: "Bestsellers", items: live.filter((p) => p.isBestseller) },
      { id: "new", label: "New in", items: live.filter((p) => p.isNew) },
      { id: "under", label: `Under ₦${(line / 100).toLocaleString("en-NG")}`, items: live.filter((p) => p.priceKobo <= line) },
      { id: "recent", label: "Recently viewed", items: showRecent ? viewed : [] },
      { id: "all", label: "Everything", items: recommend(live, { limit: 12 }) },
    ];
    return list.filter((t) => t.items.length > 0);
  }, [products, recent, exclude, showRecent]);

  const [active, setActive] = useState<string | null>(null);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  if (!current) return null;

  return (
    <section className="discover" aria-labelledby="discover-title">
      <div className="discover-head">
        <h2 id="discover-title">{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      {tabs.length > 1 && (
        <div className="discover-tabs" role="tablist" aria-label="Ways to browse">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={t.id === current.id} onClick={() => { setActive(t.id); gaEvent("discover_tab", { tab: t.id }); }}>{t.label}</button>
          ))}
        </div>
      )}
      <div className="discover-rail" role="tabpanel" aria-label={current.label}>
        {current.items.slice(0, 8).map((p) => <div className="discover-item" key={p.id}><ProductCard product={p} /></div>)}
      </div>
    </section>
  );
}
