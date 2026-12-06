import Link from "next/link";
import Image from "next/image";
import { products } from "../lib/products";

export default function OfferBanner() {
  const product = products[2];

  return (
    <section className="offer-banner home-offer" aria-labelledby="offer-heading">
      <div className="offer-panel">
        <div className="home-offer-image">
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 700px) 100vw, 32vw" />
        </div>
        <div className="offer-copy">
          <span className="eyebrow">A little something for your first order</span>
          <h2 id="offer-heading">A softer start, with 10% off.</h2>
          <p>Take 10% off your first order and find something lovely for your space.</p>
        </div>
        <div className="offer-action">
          <span className="offer-discount" aria-label="10 percent off">10% OFF</span>
          <span className="offer-code">FIRST10</span>
          <Link className="button-primary" href="/shop">Shop the collection</Link>
        </div>
      </div>
    </section>
  );
}
