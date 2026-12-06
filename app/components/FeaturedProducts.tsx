import { products } from "../lib/products";
import ProductRow from "./ProductRow";
import Link from "next/link";

export default function FeaturedProducts() {
  return (
    <section className="section featured-section homepage-products" id="first-edit" aria-labelledby="featured-heading">
      <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2 id="featured-heading">Find your new favourite.</h2></div><div className="section-intro"><p>Everyday pieces, chosen to make home feel more like yours.</p><Link className="text-link" href="/shop">Shop all pieces</Link></div></div>
      <div className="product-rows">{products.slice(0, 3).map((product, index) => <ProductRow key={product.id} product={product} index={index}/>)}</div>
    </section>
  );
}
