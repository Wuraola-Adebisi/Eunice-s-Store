"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./useCart";
import type { ClientProduct } from "./StoreData";

/** Quick add for cards. Options such as size are chosen right on the card. */
export default function QuickAdd({ product }: { product: ClientProduct }) {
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
      {sized && (
        <select className="quick-select" aria-label={sized.name} value={choice[sized.name] ?? ""} onChange={(e) => { setError(""); setChoice({ ...choice, [sized.name]: e.target.value }); }}>
          <option value="">{sized.name}</option>
          {sized.values.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      )}
      {error && <p className="quick-error" role="alert">{error}</p>}
      <div className="quick-actions">
        <button type="button" className="button-primary add-to-bag" onClick={add}>Quick add</button>
        <Link className="button-light add-to-bag" href={`/shop/${product.id}`}>View offer</Link>
      </div>
    </div>
  );
}
