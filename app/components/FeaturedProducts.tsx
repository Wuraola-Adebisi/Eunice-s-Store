import { products } from "../lib/products";
import ProductRow from "./ProductRow";

export default function FeaturedProducts() {
  return (
    <section className="section featured-section homepage-products" id="first-edit" aria-labelledby="featured-heading">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE COLLECTION</span>
          <h2 id="featured-heading">The first edit.</h2>
        </div>
        <div className="section-intro">
          <p>Three pieces to make home feel more like yours.</p>
        </div>
      </div>
      <div className="product-rows">
        {products.slice(0, 3).map((product, index) => (
          <ProductRow key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
