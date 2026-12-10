import type { ProductRecord } from "../../../lib/cms";
import RatingSummary from "../reviews/RatingSummary";
import ReviewCard from "../reviews/ReviewCard";

type Props = { reviews: ProductRecord["landing"]["reviews"]; rating: { average: number; count: number; stars: number[] } | null; alt: string; image?: string };

export default function ReviewsSection({ reviews, rating, alt, image }: Props) {
  const photos = reviews.flatMap((r) => r.photos ?? []).length;
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">What buyers say</h2>
      <div className="rv-layout">
        {rating && <RatingSummary {...rating} />}
        <div>
          {photos > 0 && <p className="rv-note">{photos} {photos === 1 ? "photo" : "photos"} from buyers</p>}
          <ul className="rv-list">{reviews.map((review, i) => <ReviewCard key={i} review={review} alt={alt} image={image} />)}</ul>
        </div>
      </div>
    </div>
  );
}
