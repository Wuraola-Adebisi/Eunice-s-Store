import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { getStorefrontProducts } from "../lib/cms";
import { Stars } from "./landing/Graphics";

/** Shows real reviews from the CMS. With none yet, it shows how buyers are protected instead of inventing quotes. Each card leads with the buyer's own photo, or the product they bought. */
export default async function SocialProof() {
  const products = await getStorefrontProducts();
  // Without a buyer photo, a card shows the product, rotating through its gallery so the cards do not all look the same.
  const reviews = products.flatMap((p) => {
    const gallery = [p.image, ...(p.galleryImages ?? [])];
    return p.landing.reviews.map((r, i) => ({ ...r, product: p.name, picture: r.photos?.[0] ?? gallery[i % gallery.length], ownPhoto: !!r.photos?.length }));
  });
  return (
    <section className="section social-proof" aria-labelledby="proof-heading">
      <div className="section-heading"><h2 id="proof-heading">What buyers say</h2></div>
      {reviews.length ? (
        <ul className="home-reviews">
          {reviews.slice(0, 6).map((r, i) => (
            <li key={i}>
              <span className="home-review-photo"><Image src={r.picture} alt={r.ownPhoto ? `Photo from ${r.name}` : ""} fill sizes="(max-width: 700px) 90vw, 300px" /></span>
              <div className="home-review-body">
                <Stars rating={r.rating} />
                <p>{r.body}</p>
                <span className="home-review-by"><strong>{r.name}{r.location ? `, ${r.location}` : ""}</strong>{r.verified && <em><BadgeCheck size={14} aria-hidden="true" /> Verified buyer</em>}<small>{r.product}</small></span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="proof-empty"><p>Reviews from real buyers will show here once the first orders have arrived. Every review is from a customer who bought the item.</p></div>
      )}
    </section>
  );
}
