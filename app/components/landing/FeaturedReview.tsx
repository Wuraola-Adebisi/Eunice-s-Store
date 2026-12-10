import { Stars } from "./Graphics";

type Props = { review: { body: string; name: string; rating: number; location?: string } | null };

/** One real review, shown right under the add to cart button. Renders nothing until a product has reviews. */
export default function FeaturedReview({ review }: Props) {
  if (!review) return null;
  return (
    <figure className="lp-featured-review">
      <figcaption><strong>{review.location ? `${review.name}, ${review.location}` : review.name}</strong> <Stars rating={review.rating} /></figcaption>
      <blockquote>{review.body}</blockquote>
    </figure>
  );
}
