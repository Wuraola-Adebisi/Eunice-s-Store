import Link from "next/link";
import SiteShell from "./components/SiteShell";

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
            <article className="product-card">
              <Link href="/shop" className="product-visual"><span className="product-index">01 / THE EDIT</span><div className="product-shape" /><span className="product-note">Form · Function · Feel</span></Link>
              <div className="product-info"><div><h3>The Essential</h3><p>A thoughtful everyday piece. Product details coming soon.</p><Link className="text-link" href="/shop">Discover the details</Link></div><span className="product-price">Coming soon</span></div>
            </article>
            <article className="product-card">
              <Link href="/shop" className="product-visual alt"><span className="product-index">02 / THE EDIT</span><div className="product-shape alt" /><span className="product-note">Made for everyday</span></Link>
              <div className="product-info"><div><h3>The Signature</h3><p>A second considered choice. More about this piece soon.</p><Link className="text-link" href="/shop">Discover the details</Link></div><span className="product-price">Coming soon</span></div>
            </article>
          </div>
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
