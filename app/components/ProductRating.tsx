import { Stars } from "./landing/Graphics";
import type { ClientProduct } from "./StoreData";

type Props = { rating: ClientProduct["rating"]; review: ClientProduct["review"] };

/** Stars, the average, the number of reviews and one short review. Renders nothing until a product has reviews. */
export default function ProductRating({ rating, review }: Props) {
  if (!rating) return null;
  return (
    <div className="card-rating">
      <p><Stars rating={rating.average} /> <strong>{rating.average}</strong> <span>({rating.count})</span></p>
      {review && <blockquote>&ldquo;{review.body}&rdquo; <cite>{review.name}</cite></blockquote>}
    </div>
  );
}
