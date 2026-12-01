import Image from "next/image";
import Link from "next/link";
import { getStoreProducts } from "../lib/store-content";

export default async function OfferBanner() {
  const featured = (await getStoreProducts())[0];
  if (!featured) return null;

  return (
    <section className="offer-banner" aria-labelledby="offer-heading">
      <div className="offer-image">
        <Image src={featured.image} alt={featured.imageAlt} fill sizes="(max-width: 700px) 100vw, 38vw" priority />
        <span>THE FIRST EDIT</span>
      </div>
      <div className="offer-copy">
        <div className="offer-kicker">A little welcome from us</div>
        <div className="offer-main">
          <span className="offer-discount">10% OFF</span>
          <div>
            <h2 id="offer-heading">Your first order.</h2>
            <p>A little something towards the pieces you have your eye on.</p>
          </div>
        </div>
        <div className="offer-action">
          <span>USE CODE <strong>FIRST10</strong></span>
          <Link href="/shop" aria-label="Shop the collection and use the welcome offer">Shop the collection <span aria-hidden="true">↗</span></Link>
        </div>
        <p className="offer-footnote">Enter the code in your cart. Preview offer. Final dates and eligibility will be confirmed before launch.</p>
      </div>
    </section>
  );
}
