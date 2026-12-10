import type { ProductRecord } from "../../../lib/cms";
import { Stars } from "../Graphics";

type Props = { reviews: ProductRecord["landing"]["reviews"]; rating: { average: number; count: number } | null };

export default function ReviewsSection({ reviews, rating }: Props) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">What buyers say</h2>
      {rating && <p className="lp-center lp-rating-line"><Stars rating={rating.average} /> {rating.average} from {rating.count} {rating.count === 1 ? "review" : "reviews"}</p>}
      <ul className="lp-reviews">{reviews.map((review, i) => (
        <li key={i}><Stars rating={review.rating} /><p>{review.body}</p><span>{review.name}{review.location ? `, ${review.location}` : ""}</span></li>
      ))}</ul>
    </div>
  );
}
