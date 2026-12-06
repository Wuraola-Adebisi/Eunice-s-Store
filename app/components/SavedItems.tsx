"use client";

import Link from "next/link";
import { useStoreData } from "./StoreData";
import ProductCard from "./ProductCard";
import { useWishlist } from "./WishlistProvider";

export default function SavedItems() {
  const { ids } = useWishlist();
  const { products } = useStoreData();
  const saved = products.filter((product) => ids.includes(product.id));

  if (!saved.length) {
    return (
      <section className="cart-layout">
        <div className="cart-empty">
          <h2>Nothing saved yet.</h2>
          <p>Tap the heart on any piece to keep it here for later.</p>
          <Link className="button-primary" href="/">Keep browsing</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section saved-section">
      <div className="product-grid-2">
        {saved.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
