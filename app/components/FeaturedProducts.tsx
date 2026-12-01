import Link from "next/link";
import { products } from "../lib/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="section featured-section">
      <div className="section-heading">
        <div><span className="eyebrow">A good place to start</span><h2>The first few favourites.</h2></div>
        <div className="section-intro"><p>A small, considered collection for slower mornings, softer landings and the everyday rituals in between.</p><Link className="text-link" href="/shop">View the collection</Link></div>
      </div>
      <div className="product-grid">
        {products.slice(0, 2).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
      </div>
      <p className="catalogue-note">Prices shown are sample prices for design review and are not final retail prices.</p>
    </section>
  );
}
