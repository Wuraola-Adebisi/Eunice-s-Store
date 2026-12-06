import Link from "next/link";
import { getAllProducts } from "../lib/cms";
import { offersOf } from "../lib/offers";
import { OfferArt, Sparkle } from "./landing/Graphics";

/** Each product has its own deal, so the homepage shows them one by one and links to that product's page. */
export default async function OfferBanner() {
  const products = await getAllProducts();
  return (
    <section className="home-offers" id="offers" aria-labelledby="offer-heading" style={{ ["--gfx-fill" as string]: "#fff", ["--gfx-ink" as string]: "#0b2868", ["--gfx-card" as string]: "#fff" }}>
      <h2 id="offer-heading">Deals, product by product</h2>
      <ul className="home-offer-grid">
        {products.map((product) => {
          const offer = offersOf(product, product.landing.gift?.name)[0];
          if (!offer) return null;
          return (
            <li key={product.id}>
              <Link href={`/shop/${product.id}`}>
                <OfferArt kind={offer.kind} units={offer.units} />
                <h3>{offer.short}</h3>
                <p>{product.name}</p>
                <span className="home-offer-link">Shop it <Sparkle size={14} /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
