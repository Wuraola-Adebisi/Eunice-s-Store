import { getStorefrontProducts } from "../lib/cms";
import { Stars } from "./landing/Graphics";

/** Shows real reviews from the CMS. With none yet, it shows how buyers are protected instead of inventing quotes. */
export default async function SocialProof() {
  const products = await getStorefrontProducts();
  const reviews = products.flatMap((p) => p.landing.reviews.map((r) => ({ ...r, product: p.name })));
  return (
    <section className="section social-proof" aria-labelledby="proof-heading">
      <div className="section-heading"><h2 id="proof-heading">What buyers say</h2></div>
      {reviews.length ? (
        <ul className="lp-reviews">{reviews.slice(0, 6).map((r, i) => <li key={i}><Stars rating={r.rating} /><p>{r.body}</p><span>{r.name}{r.location ? `, ${r.location}` : ""} on {r.product}</span></li>)}</ul>
      ) : (
        <div className="proof-empty"><p>Reviews from real buyers will show here once the first orders have arrived. Every review is from a customer who bought the item.</p></div>
      )}
    </section>
  );
}
