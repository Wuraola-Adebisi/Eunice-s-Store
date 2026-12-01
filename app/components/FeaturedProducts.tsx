import Link from "next/link";
import { products } from "../lib/products";
import ProductRow from "./ProductRow";

export default function FeaturedProducts() {
  const selection = products.slice(0, 2);
  return (
    <section className="section featured-section">
      <div className="section-heading">
        <h2>The first few favourites.</h2>
        <div className="section-intro">
          <p>A small collection for slower mornings and the everyday routines in between.</p>
          <Link className="text-link" href="/shop">View the collection</Link>
        </div>
      </div>
      {selection.length > 0 ? (
        <div className="product-rows">
          {selection.map((product, index) => <ProductRow key={product.id} product={product} index={index} />)}
        </div>
      ) : (
        <p className="catalogue-note">The next collection is being prepared. Check back soon.</p>
      )}
    </section>
  );
}
