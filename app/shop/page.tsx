import SiteShell from "../components/SiteShell";
import AddToBagButton from "../components/AddToBagButton";
import { products } from "../lib/products";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  return <SiteShell><main><section className="page-hero"><span className="eyebrow">The collection</span><h1>SHOP THE EDIT.</h1><p>A focused selection of pieces chosen for their design, usefulness and staying power. Our first collection is taking shape.</p></section><section className="section"><div className="product-grid">
    {products.map((product, index) => <article className="product-card" key={product.id}><div className={`product-visual ${index === 1 ? "alt" : ""}`}><span className="product-index">0{index + 1} / FIRST EDIT</span><div className={`product-shape ${index === 1 ? "alt" : ""}`} /><span className="product-note">Details to follow</span></div><div className="product-info"><div><h3>{product.name}</h3><p>{product.description}</p><AddToBagButton productId={product.id} /></div><span className="product-price">Price to be confirmed</span></div></article>)}
  </div><p className="catalogue-note">The product names, imagery and catalogue are placeholders while the product direction is being finalised. Prices and specifications will be confirmed before sales begin.</p></section></main></SiteShell>;
}
