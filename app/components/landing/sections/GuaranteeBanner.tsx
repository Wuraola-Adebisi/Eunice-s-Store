import Link from "next/link";

/** A full-width promise before the questions. The wording follows the returns policy page. */
export default function GuaranteeBanner({ days }: { days: number }) {
  return (
    <div className="lp-wrap lp-guarantee">
      <span className="lp-guarantee-badge" aria-hidden="true"><b>{days}</b><i>day promise</i></span>
      <div>
        <h2>Our {days}-day promise.</h2>
        <p>Damaged, faulty or not what you ordered? We replace it or refund you. Changed your mind? Send it back unused within {days} days and we refund the item.</p>
      </div>
      <Link className="lp-cta lp-cta-inline" href="/returns">How returns work</Link>
    </div>
  );
}
