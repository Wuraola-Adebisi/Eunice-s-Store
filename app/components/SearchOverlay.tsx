"use client";

import MiniSuggestions from "./MiniSuggestions";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import { useStoreData } from "./StoreData";
import { useDialog } from "./useDialog";
import { Price } from "./Price";

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog(open, onClose);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { products: catalogue } = useStoreData();

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return catalogue;
    return catalogue.filter((product) => [product.name, product.description, product.category].some((value) => value.toLowerCase().includes(term)));
  }, [query, catalogue]);

  if (!open) return null;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (results[0]) {
      onClose();
      router.push(`/shop/${results[0].id}`);
    }
  }

  return (
    <div ref={ref} className="search-overlay" role="dialog" aria-modal="true" aria-label="Search the shop" tabIndex={-1}>
      <form className="search-field" onSubmit={handleSubmit} role="search">
        <Search size={26} aria-hidden="true" />
        <label className="visually-hidden" htmlFor="site-search">Search the shop</label>
        <input id="site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the shop" autoComplete="off" enterKeyHint="search" />
        <button type="button" className="icon-button" aria-label="Close search" onClick={onClose}><X size={24} aria-hidden="true" /></button>
      </form>
      <p className="search-label" role="status">{query.trim() ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Everything in the shop"}</p>
      {results.length > 0 ? (
        <ul className="search-results">
          {results.map((product) => (
            <li key={product.id}>
              <Link href={`/shop/${product.id}`} onClick={onClose}>
                <span className="search-thumb" data-tone={product.tone ?? "sky"}><Image src={product.image} alt="" fill sizes="72px" /></span>
                <span className="search-info"><strong>{product.name}</strong><span>{product.category}</span></span>
                <span className="search-price"><Price kobo={product.priceKobo}/></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="search-empty">
          <p>Nothing matches that yet. Try another word, or start with one of these.</p>
          <MiniSuggestions title="Popular right now" onPick={onClose} />
          <Link className="button-primary" href="/shop" onClick={onClose}>View the collection</Link>
        </div>
      )}
    </div>
  );
}
