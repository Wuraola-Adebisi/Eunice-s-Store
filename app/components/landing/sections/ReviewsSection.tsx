import type { ProductRecord } from "../../../lib/cms";
import ReviewsBrowser from "../reviews/ReviewsBrowser";

type Props = { reviews: ProductRecord["landing"]["reviews"]; rating: { average: number; count: number; stars: number[] } | null; alt: string; image?: string };

/** What buyers say: the score, every buyer photo, then the reviews with filters so the shopper finds what worries them most. */
export default function ReviewsSection({ reviews, rating, alt, image }: Props) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">What buyers say</h2>
      <ReviewsBrowser reviews={reviews} rating={rating} alt={alt} image={image} />
    </div>
  );
}
