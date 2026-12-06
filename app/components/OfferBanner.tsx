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
          <span className="eyebrow">A little something for home</span>
          <h2 id="offer-heading">Make space for the softer things.</h2>
          <p>Thoughtful textures and easy layers for the places you love spending time in.</p>
        </div>
        <div className="offer-action">
          <Link className="button-primary" href="/shop">Explore the collection</Link>
        </div>
      </div>
    </section>
  );
}
