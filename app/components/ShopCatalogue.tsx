"use client";

import { useMemo, useState } from "react";
import type { ClientProduct } from "./StoreData";
import ProductCard from "./ProductCard";

import { Price } from "./Price";

type Sort = "featured" | "newest" | "popular" | "price-asc" | "price-desc";
const PAGE = 8;
const ALL = "All";

export default function ShopCatalogue({ products, initialSort = "featured", initialCategory = ALL }: { products: ClientProduct[]; initialSort?: Sort; initialCategory?: string }) {
  const categories = useMemo(() => [ALL, ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const max = Math.max(...products.map((p) => p.priceKobo));
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : ALL);
  const [sort, setSort] = useState<Sort>(initialSort);
  const [price, setPrice] = useState(max);
  const [inStock, setInStock] = useState(false);
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    const filtered = products.filter((p) => (category === ALL || p.category === category) && p.priceKobo <= price && (!inStock || p.availability === "inStock"));
    const rank = (p: ClientProduct) => (sort === "newest" ? Number(!!p.isNew) : sort === "popular" ? Number(!!p.isBestseller) : 0);
    return [...filtered].sort((a, b) => sort === "price-asc" ? a.priceKobo - b.priceKobo : sort === "price-desc" ? b.priceKobo - a.priceKobo : rank(b) - rank(a));
  }, [products, category, sort, price, inStock]);

  return (
    <section className="section catalogue">
      <div className="catalogue-bar">
        <div className="chip-row" role="group" aria-label="Category">
          {categories.map((name) => <button key={name} type="button" className={name === category ? "chip is-on" : "chip"} onClick={() => { setCategory(name); setShown(PAGE); }}>{name}</button>)}
        </div>
        <div className="catalogue-controls">
          <label>Max price <strong><Price kobo={price}/></strong>
            <input type="range" min={Math.min(...products.map((p) => p.priceKobo))} max={max} step={100000} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
          </label>
          <label className="check"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> In stock only</label>
          <label>Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="featured">Featured</option><option value="newest">New arrivals</option><option value="popular">Bestsellers</option>
              <option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option>
            </select>
          </label>
        </div>
      </div>
      <p className="catalogue-count" aria-live="polite">{list.length} {list.length === 1 ? "product" : "products"}</p>
      {list.length ? <div className="product-grid-2 home-grid">{list.slice(0, shown).map((p) => <ProductCard key={p.id} product={p} />)}</div> : <div className="cart-empty catalogue-empty"><h2>Nothing matches these filters.</h2><p>Try a higher price or another category. Everything else is still here.</p><button type="button" className="button-primary" onClick={() => { setCategory(ALL); setPrice(max); setInStock(false); }}>Show everything</button></div>}
      {list.length > shown && <div className="load-more"><button type="button" className="button-secondary" onClick={() => setShown(shown + PAGE)}>Load more</button></div>}
    </section>
  );
}
