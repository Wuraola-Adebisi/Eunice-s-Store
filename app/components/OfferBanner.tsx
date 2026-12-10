import Link from "next/link";
import { getSettings } from "../lib/cms";
import { OfferArt, Sparkle } from "./landing/Graphics";

/** The one offer on the homepage: free delivery on every order. Product pages carry each product's own extras. */
export default async function OfferBanner() {
  if (!(await getSettings()).freeDelivery) return null;
  return (
    <section className="home-offers" id="offers" aria-labelledby="offer-heading" style={{ ["--gfx-fill" as string]: "#fff", ["--gfx-ink" as string]: "#0b2868", ["--gfx-card" as string]: "#fff" }}>
      <div className="home-offer-single">
        <OfferArt kind="delivery" units={1} />
        <div>
          <h2 id="offer-heading">Free delivery on every order</h2>
          <p>Collect from a motor park near you or have it brought to your door. We cover the delivery, whatever you buy.</p>
          <Link className="button-primary" href="#shop">Start shopping <Sparkle size={14} /></Link>
        </div>
      </div>
    </section>
  );
}
