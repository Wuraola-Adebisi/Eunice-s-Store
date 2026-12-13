import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Review } from "../../lib/landing-content";
import { Stars } from "./Graphics";

/** The review to show by the buy button: a strong, short one, preferring a customer photo, then a verified buyer. */
export function pickProofReview(reviews: Review[]): Review | null {
  const candidates = reviews.filter((r) => r.rating >= 4 && r.body.length <= 160);
  const score = (r: Review) => (r.photos?.length ? 4 : 0) + (r.verified ? 2 : 0) + r.rating / 5;
  return candidates.sort((a, b) => score(b) - score(a) || a.body.length - b.body.length)[0] ?? null;
}

/** Proof right under the add to cart button: one customer's words (with their photo when there is one) and the return promise. */
export default function BuyProof({ reviews, returnDays }: { reviews: Review[]; returnDays: number }) {
  const review = pickProofReview(reviews);
  const photo = review?.photos?.[0];
  if (!review && returnDays <= 0) return null;
  return (
    <div className="lp-proof">
      {review && (
        <figure className="lp-proof-review">
          {photo && <Image className="lp-proof-photo" src={photo} alt={`Photo from ${review.name}`} width={120} height={120} />}
          <div>
            <blockquote>{review.body}</blockquote>
            <figcaption>
              <Stars rating={review.rating} /> <span><strong>{review.name}</strong>{review.location ? `, ${review.location}` : ""}</span>
              {review.verified && <span className="lp-proof-verified">Verified buyer</span>}
            </figcaption>
          </div>
        </figure>
      )}
      {returnDays > 0 && (
        <p className="lp-proof-promise">
          <ShieldCheck size={20} aria-hidden="true" />
          <span><strong>Our {returnDays}-day promise.</strong> Damaged or not what you ordered? We replace it or refund you. <Link href="/returns">How returns work</Link></span>
        </p>
      )}
    </div>
  );
}
