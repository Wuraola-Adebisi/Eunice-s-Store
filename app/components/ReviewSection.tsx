import Link from "next/link";

type Review = { name: string; location: string; product: string; rating: number; title: string; body: string };

const sampleReviews: Review[] = [
  { name: "Amara O.", location: "Lagos", product: "The Everyday Set", rating: 5, title: "Exactly the feeling I wanted", body: "It gives the room a calmer, more put-together feel without trying too hard. I love how easy it is to style." },
  { name: "Tomi A.", location: "Ibadan", product: "The Soft Living Edit", rating: 5, title: "Thoughtful little details", body: "The whole edit feels considered. It is the sort of piece that makes an ordinary corner feel a bit more special." },
  { name: "Nneka E.", location: "Abuja", product: "The Everyday Set", rating: 4, title: "Simple and lovely", body: "I like that it feels understated. It works with the things I already have instead of competing with them." },
  { name: "Zainab K.", location: "Lagos", product: "The Soft Living Edit", rating: 5, title: "A lovely addition", body: "A beautiful finishing touch for my space. I would happily build the rest of the room around this kind of look." },
];

function Stars({ rating }: { rating: number }) {
  return <span className="review-stars" aria-label={`${rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => index < rating ? "★" : "☆").join("")}</span>;
}

export default function ReviewSection({ productName }: { productName?: string }) {
  const reviews = productName ? sampleReviews.filter((review) => review.product === productName) : sampleReviews.slice(0, 3);
  return (
    <section className="section reviews-section" id="reviews" aria-labelledby="reviews-heading">
      <div className="reviews-heading">
        <div>
          <span className="eyebrow">{productName ? "A note about this piece" : "A few kind words"}</span>
          <h2 id="reviews-heading">{productName ? "The little things people notice." : "Good things are better shared."}</h2>
        </div>
        <div className="reviews-intro">
          <p>{productName ? `A closer look at what makes ${productName} worth bringing home.` : "A considered edit is always better with a little perspective. Here are a few notes from the community."}</p>
          <span className="reviews-preview-label">Sample reviews · Preview content</span>
        </div>
      </div>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name + review.product}>
            <div className="review-card-top"><Stars rating={review.rating} /><span className="review-product">{review.product}</span></div>
            <h3>{review.title}</h3>
            <p className="review-quote">“{review.body}”</p>
            <div className="review-author"><span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><span>{review.location}</span></div></div>
          </article>
        ))}
      </div>
      <div className="reviews-footer"><p>Have a thought to share? We would love to hear from you.</p><Link className="text-link" href="/contact">Talk to us</Link></div>
    </section>
  );
}
