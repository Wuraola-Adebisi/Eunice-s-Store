import { getAllProducts } from "../lib/cms";
import { Stars } from "./landing/Graphics";

/** Shows real reviews from the CMS. With none yet, it shows how buyers are protected instead of inventing quotes. */
export default async function SocialProof() {
  const products = await getAllProducts();
  const reviews = products.flatMap((p) => p.landing.reviews.map((r) => ({ ...r, product: p.name })));
  return (
    <section className="section social-proof" aria-labelledby="proof-heading">
      <div className="section-heading"><h2 id="proof-heading">{reviews.length ? "What buyers say" : "Why buyers feel safe"}</h2></div>
      {reviews.length ? (
        <ul className="lp-reviews">{reviews.slice(0, 6).map((r, i) => <li key={i}><Stars rating={r.rating} /><p>{r.body}</p><span>{r.name}{r.location ? `, ${r.location}` : ""} on {r.product}</span></li>)}</ul>
      ) : (
        <ul className="lp-reviews">
          <li><h3>Registered business</h3><p>Our CAC certificate and RC number are shown below.</p></li>
          <li><h3>Delivery code</h3><p>Your order is handed over only when you give the rider your 4-digit code.</p></li>
          <li><h3>7-day returns</h3><p>Not right? Send it back unused within 7 days.</p></li>
        </ul>
      )}
    </section>
  );
}
