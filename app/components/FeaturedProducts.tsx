import Link from "next/link";
import { getStoreProducts } from "../lib/store-content";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const products = await getStoreProducts();
  const featured = products.filter((product) => product.isFeatured);
  const selection = (featured.length ? featured : products).slice(0, 2);

  return (
    <section className="section featured-section">
      <div className="section-heading">
        <div><span className="eyebrow">A good place to start</span><h2>The first few favourites.</h2></div>
        <div className="section-intro"><p>A small, considered collection for slower mornings, softer landings and the everyday rituals in between.</p><Link className="text-link" href="/shop">View the collection</Link></div>
      </div>
      {selection.length > 0 ? (
        <div className="product-grid">
          {selection.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      ) : <p className="catalogue-note">The next collection is being prepared. Check back soon.</p>}
    </section>
  );
}
