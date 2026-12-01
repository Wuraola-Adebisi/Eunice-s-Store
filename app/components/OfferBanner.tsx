import Link from "next/link";

export default function OfferBanner() {
  return (
    <section className="offer-banner" aria-labelledby="offer-heading">
      <div className="offer-kicker">A little welcome from us</div>
      <div className="offer-main">
        <span className="offer-discount">10% OFF</span>
        <div>
          <h2 id="offer-heading">Your first order.</h2>
          <p>Something lovely for your space, with a little saving to go with it.</p>
        </div>
      </div>
      <div className="offer-action">
        <span>USE CODE <strong>FIRST10</strong></span>
        <Link href="/shop" aria-label="Shop the collection and use the welcome offer">Shop now <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
