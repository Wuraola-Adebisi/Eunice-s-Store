"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "../lib/products";

export default function ShopCatalogue() {
  const categories = useMemo(
    () => ["All pieces", ...Array.from(new Set(products.map((product) => product.category)))],
    [],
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
  }, [activeCategory, search]);

  return (
    <section className="section shop-catalogue">
      <div className="catalogue-toolbar">
        <span className="eyebrow">The first edit</span>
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
        <div className="product-grid shop-grid">
          {visibleProducts.map((product, index) => <div id={product.id} key={product.id}><ProductCard product={product} index={index} /></div>)}
        </div>
      ) : (
        <div className="catalogue-empty">
          <span className="eyebrow">No matches just yet</span>
          <p>Try another search or view the full collection.</p>
          <button type="button" className="text-link" onClick={() => { setSearch(""); setActiveCategory("All pieces"); }}>Clear filters</button>
        </div>
      )}
      <p className="catalogue-note">Sample products and prices are being used for this design review. Final product specifications, photography and prices will be confirmed before launch.</p>
    </section>
  );
}
