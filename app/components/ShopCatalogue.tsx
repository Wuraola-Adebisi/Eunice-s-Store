"use client";

import { LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { StoreProduct } from "../lib/products";
import ProductCard from "./ProductCard";
import ProductRow from "./ProductRow";
import { useDialog } from "./useDialog";

type Sort = "featured" | "price-asc" | "price-desc" | "name";
type View = "rows" | "grid";

const ALL = "All pieces";
const VIEW_KEY = "eunices-store-shop-view";
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function ShopCatalogue({ products }: { products: StoreProduct[] }) {
  const categories = useMemo(() => [ALL, ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [view, setView] = useState<View>("rows");
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const sheetRef = useDialog(sheetOpen, closeSheet);

  // Phones default to the compact grid. A saved choice wins.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_KEY);
      if (saved === "rows" || saved === "grid") {
        setView(saved);
        return;
      }
    } catch {
      // Ignore storage errors.
    }
    if (window.matchMedia("(max-width: 700px)").matches) setView("grid");
  }, []);

  // Links such as /shop#bed-linen open that category.
  useEffect(() => {
    function applyHash() {
      const match = categories.find((category) => slug(category) === window.location.hash.slice(1));
      if (match) setActiveCategory(match);
    }
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [categories]);

  function chooseView(next: View) {
    setView(next);
    try {
      window.localStorage.setItem(VIEW_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === ALL || product.category === activeCategory;
      const matchesSearch = !query || [product.name, product.description, product.category].some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.priceKobo - b.priceKobo);
    if (sort === "price-desc") sorted.sort((a, b) => b.priceKobo - a.priceKobo);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [activeCategory, products, search, sort]);

  const filterCount = (activeCategory !== ALL ? 1 : 0) + (search.trim() ? 1 : 0);
  const clearFilters = () => { setSearch(""); setActiveCategory(ALL); };

  const chips = (
    categories.map((category) => (
      <button key={category} type="button" className={activeCategory === category ? "category-filter is-active" : "category-filter"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
        {category}
      </button>
    ))
  );

  return (
    <section className="section shop-catalogue">
      <div className="catalogue-toolbar">
        <span className="catalogue-title">The first edit</span>
        <span className="catalogue-count" role="status">{visibleProducts.length} of {products.length} pieces</span>
      </div>

      <label className="catalogue-search">
        <span className="visually-hidden">Search the collection</span>
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" enterKeyHint="search" />
      </label>

      <div className="catalogue-bar">
        <div className="category-filters" aria-label="Filter by category">{chips}</div>
        <div className="catalogue-bar-actions">
          <button type="button" className="filter-trigger" onClick={() => setSheetOpen(true)} aria-haspopup="dialog">
            <SlidersHorizontal size={18} aria-hidden="true" /> Filter{filterCount > 0 ? ` (${filterCount})` : ""}
          </button>
          <label className="sort-select">
            <span className="visually-hidden">Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>
          <div className="view-toggle" role="group" aria-label="Layout">
            <button type="button" aria-pressed={view === "rows"} aria-label="Large rows" onClick={() => chooseView("rows")}><Rows3 size={19} aria-hidden="true" /></button>
            <button type="button" aria-pressed={view === "grid"} aria-label="Compact grid" onClick={() => chooseView("grid")}><LayoutGrid size={19} aria-hidden="true" /></button>
          </div>
        </div>
      </div>

      {visibleProducts.length ? (
        view === "rows" ? (
          <div className="product-rows">
            {visibleProducts.map((product, index) => <div id={product.id} key={product.id}><ProductRow product={product} index={index} /></div>)}
          </div>
        ) : (
          <div className="product-grid-2">
            {visibleProducts.map((product) => <div id={product.id} key={product.id}><ProductCard product={product} /></div>)}
          </div>
        )
      ) : (
        <div className="catalogue-empty">
          <span className="catalogue-title">No matches just yet</span>
          <p>{products.length ? "Try another search or view the full collection." : "New pieces are being added. Please check back soon."}</p>
          {products.length > 0 && <button type="button" className="text-link" onClick={clearFilters}>Clear filters</button>}
        </div>
      )}
      <p className="catalogue-note">Product details and prices are provided by the store and may change before an order is placed.</p>

      {sheetOpen && (
        <div className="drawer-root sheet-root">
          <button type="button" className="drawer-backdrop" aria-label="Close filters" tabIndex={-1} onClick={closeSheet} />
          <div ref={sheetRef} className="sheet" role="dialog" aria-modal="true" aria-labelledby="filter-title" tabIndex={-1}>
            <span className="sheet-handle" aria-hidden="true" />
            <h2 id="filter-title">Filter</h2>
            <p className="sheet-label">Category</p>
            <div className="sheet-chips">{chips}</div>
            <div className="sheet-actions">
              <button type="button" className="button-primary" onClick={closeSheet}>Show {visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}</button>
              {filterCount > 0 && <button type="button" className="text-link" onClick={clearFilters}>Clear filters</button>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
