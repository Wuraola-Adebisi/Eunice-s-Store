import Link from "next/link";
import SiteShell from "../components/SiteShell";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  return <SiteShell><main><section className="page-hero"><span className="eyebrow">The collection</span><h1>SHOP THE EDIT.</h1><p>A focused selection of pieces chosen for their design, usefulness and staying power. Our first collection is taking shape.</p></section><section className="section"><div className="product-grid">
    <article className="product-card"><div className="product-visual"><span className="product-index">01 / FIRST EDIT</span><div className="product-shape" /><span className="product-note">Details to follow</span></div><div className="product-info"><div><h3>The Essential</h3><p>Product description and specifications will be added when the catalogue is confirmed.</p></div><span className="product-price">Coming soon</span></div></article>
    <article className="product-card"><div className="product-visual alt"><span className="product-index">02 / FIRST EDIT</span><div className="product-shape alt" /><span className="product-note">Details to follow</span></div><div className="product-info"><div><h3>The Signature</h3><p>Product description and specifications will be added when the catalogue is confirmed.</p></div><span className="product-price">Coming soon</span></div></article>
  </div><p style={{marginTop:42,color:"var(--muted)",fontSize:12}}>The product names, imagery and catalogue shown here are placeholders while the product direction is being finalised.</p><Link className="text-link" href="/contact">Ask us a question</Link></section></main></SiteShell>;
}
