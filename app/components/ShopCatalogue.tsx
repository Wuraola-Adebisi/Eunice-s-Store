import ProductCard from "./ProductCard";
import { products } from "../lib/products";

export default function ShopCatalogue() {
  return (
    <section className="section shop-catalogue">
      <div className="catalogue-toolbar"><span className="eyebrow">The first edit</span><span className="catalogue-count">{products.length} considered pieces</span></div>
      <div className="product-grid shop-grid">{products.map((product, index) => <div id={product.id} key={product.id}><ProductCard product={product} index={index} /></div>)}</div>
      <p className="catalogue-note">Sample products and prices are being used for this design review. Final product specifications, photography and prices will be confirmed before launch.</p>
    </section>
  );
}
