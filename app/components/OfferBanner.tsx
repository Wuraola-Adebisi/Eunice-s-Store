import Link from "next/link";

export default function OfferBanner() {
  return (
    <section className="offer-banner" aria-labelledby="offer-heading">
      <div className="offer-panel">
        <span className="offer-discount">10% off</span>
        <div className="offer-copy">
          <h2 id="offer-heading">Your first order.</h2>
          <p>Enter the code FIRST10 in your cart. Preview offer. Final dates and eligibility will be confirmed before launch.</p>
        </div>
        <div className="offer-action">
          <code className="offer-code">FIRST10</code>
          <Link className="button-primary" href="/shop" aria-label="Shop the collection and use the welcome offer">
            Shop the collection
          </Link>
        </div>
      </div>
    </section>
  );
}
