"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useStoreData } from "./StoreData";
import { Price } from "./Price";
import { recentIds, recommend } from "../lib/recommend";

/**
 * A short row of products to look at next, for empty states and the cart. Uses what the shopper already has or looked at.
 */
export default function MiniSuggestions({ title, inCart = [], limit = 3, onPick }: { title: string; inCart?: string[]; limit?: number; onPick?: () => void }) {
  const { products } = useStoreData();
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { setRecent(recentIds()); }, []);
  const items = useMemo(() => {
    const like = [...inCart, ...recent].map((id) => products.find((p) => p.id === id)).filter((p): p is (typeof products)[number] => !!p).slice(0, 3);
    return recommend(products, { like, exclude: inCart, limit });
  }, [products, inCart, recent, limit]);
  if (!items.length) return null;
  return (
    <div className="mini-sugg">
      <p className="mini-sugg-title">{title}</p>
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            <Link href={`/shop/${p.id}`} onClick={onPick} data-track="suggestion_click" data-track-label={p.id}>
              <span className="mini-sugg-img" data-tone={p.tone ?? "sky"}><Image src={p.image} alt="" fill sizes="72px" /></span>
              <span className="mini-sugg-text"><strong>{p.name}</strong><span><Price kobo={p.priceKobo} /></span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
