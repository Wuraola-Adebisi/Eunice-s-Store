import Link from "next/link";
import SiteShell from "./components/SiteShell";
import AddToBagButton from "./components/AddToBagButton";
import { products } from "./lib/products";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">The first edit · Thoughtfully selected</span>
            <h1>GOOD TASTE.<br /><em>GOOD</em> THINGS.</h1>
            <p>Not more for the sake of more. Just well-considered pieces that make everyday life feel a little more like your own.</p>
            <div className="actions"><Link className="button-primary" href="/shop">Explore the collection</Link><Link className="button-secondary" href="/about">Get to know us</Link></div>
          </div>
          <div className="hero-art" aria-label="Abstract sculptural product artwork">
            <span className="art-label">Eunice's Store · The edit no. 01</span>
            <div className="art-orbit" />
            <div className="art-object" />
            <div className="art-stamp">CHOSEN<br />WITH<br />INTENTION</div>
          </div>
        </section>
        <section className="section">
          <div className="section-heading">
            <div><span className="eyebrow">A good place to start</span><h2>The first few favourites.</h2></div>
            <p>A small, considered collection. Each piece has a reason to be here. The details matter, and so does how it fits into your life.</p>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.id}>
                <Link href="/shop" className={`product-visual ${index === 1 ? "alt" : ""}`}><span className="product-index">0{index + 1} / THE EDIT</span><div className={`product-shape ${index === 1 ? "alt" : ""}`} /><span className="product-note">Form · Function · Feel</span></Link>
                <div className="product-info"><div><h3>{product.name}</h3><p>{product.description}</p><AddToBagButton productId={product.id} /></div><span className="product-price">Price to be confirmed</span></div>
              </article>
            ))}
          </div>
          <p className="catalogue-note">Our first collection is being finalised. Product details and prices will be published before orders open.</p>
        </section>
        <section className="blue-band">
          <div><span className="eyebrow">A little less, a lot better</span><h2>Buy thoughtfully.<br />Enjoy thoroughly.</h2></div>
          <div><p>We believe the best purchases are the ones that keep making sense long after checkout. Useful, well-made, considered. That's the standard we're building around.</p><div className="actions"><Link className="button-secondary" href="/about">The thinking behind the store</Link></div></div>
        </section>
        <section className="trust-row" aria-label="Our commitments">
          <div className="trust-item"><strong>Considered selection</strong><span>Fewer pieces. Better reasons.</span></div>
          <div className="trust-item"><strong>Clear information</strong><span>Know what you're buying.</span></div>
          <div className="trust-item"><strong>Helpful support</strong><span>Real answers when you need them.</span></div>
        </section>
      </main>
    </SiteShell>
  );
}
