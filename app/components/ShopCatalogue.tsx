"use client";

import { useMemo, useState } from "react";
import type { StoreProduct } from "../lib/products";
import ProductRow from "./ProductRow";

export default function ShopCatalogue({ products }: { products: StoreProduct[] }) {
  const categories = useMemo(
    () => ["All pieces", ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const [search, setSearch] = useState("");

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All pieces" || product.category === activeCategory;
      const matchesSearch = !query || [product.name, product.description, product.category]
        .some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, products, search]);

  return (
    <section className="section shop-catalogue">
      <div className="catalogue-toolbar">
        <span className="catalogue-title">The first edit</span>
        <span className="catalogue-count">{visibleProducts.length} of {products.length} pieces</span>
      </div>
      <div className="catalogue-controls">
        <label className="catalogue-search">
          <span className="visually-hidden">Search the collection</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" />
        </label>
        <div className="category-filters" aria-label="Filter by category">
          {categories.map((category) => (
            <button key={category} type="button" className={activeCategory === category ? "category-filter is-active" : "category-filter"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>
      {visibleProducts.length ? (
        <div className="product-rows">
          {visibleProducts.map((product, index) => <div id={product.id} key={product.id}><ProductRow product={product} index={index} /></div>)}
        </div>
      ) : (
        <div className="catalogue-empty">
          <span className="catalogue-title">No matches just yet</span>
          <p>{products.length ? "Try another search or view the full collection." : "New pieces are being added. Please check back soon."}</p>
          {products.length > 0 && <button type="button" className="text-link" onClick={() => { setSearch(""); setActiveCategory("All pieces"); }}>Clear filters</button>}
        </div>
      )}
      <p className="catalogue-note">Product details and prices are provided by the store and may change before an order is placed.</p>
    </section>
  );
}
