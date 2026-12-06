"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./useCart";
import type { ClientProduct } from "./StoreData";

/** Quick add for cards. Options such as size are chosen right on the card. */
export default function QuickAdd({ product, full = false }: { product: ClientProduct; full?: boolean }) {
  const { addItem, openDrawer } = useCart();
  const [choice, setChoice] = useState<Record<string, string>>(() => Object.fromEntries(product.options.filter((o) => !/size/i.test(o.name)).map((o) => [o.name, o.values[0]])));
  const [error, setError] = useState("");
  const unavailable = product.availability !== "inStock";
  const sized = product.options.find((o) => /size/i.test(o.name));

  function add() {
    if (sized && !choice[sized.name]) { setError(`Choose a ${sized.name.toLowerCase()}`); return; }
    addItem(product.id, 1, choice);
    openDrawer();
  }

  if (unavailable) return <span className="button-light add-to-bag is-disabled">{product.availability === "comingSoon" ? "Coming soon" : "Sold out"}</span>;
  return (
    <div className="quick-add">
      {(full ? product.options : sized ? [sized] : []).map((option) => (
        <label key={option.name} className={full ? "quick-field" : undefined}>
          {full && <span>{option.name}</span>}
          <select className="quick-select" aria-label={option.name} value={choice[option.name] ?? ""} onChange={(e) => { setError(""); setChoice({ ...choice, [option.name]: e.target.value }); }}>
            <option value="">{full ? "Select" : option.name}</option>
            {option.values.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      ))}
      {error && <p className="quick-error" role="alert">{error}</p>}
      <div className="quick-actions">
        <button type="button" className="button-primary add-to-bag" onClick={add}>Quick add</button>
        <Link className="button-light add-to-bag" href={`/shop/${product.id}`}>{full ? "Full details" : "View offer"}</Link>
      </div>
    </div>
  );
}
