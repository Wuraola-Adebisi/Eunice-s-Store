import Link from "next/link";

export default function ReviewSection({ productName }: { productName?: string }) {
  return (
    <section className="section reviews-section" id="reviews" aria-labelledby="reviews-heading">
      <div className="reviews-heading">
        <div>
          <span className="eyebrow">{productName ? "A note about this piece" : "Good things are better shared"}</span>
          <h2 id="reviews-heading">{productName ? "Have this at home?" : "A little room for your words."}</h2>
        </div>
        <p>
          {productName
            ? `Have you tried ${productName}? We would love to hear what you think.`
            : "We are building this collection one thoughtful choice at a time. As the first orders find their homes, this is where customer experiences will live."}
        </p>
      </div>
      <div className="reviews-empty">
        <span className="reviews-mark" aria-hidden="true">“ ”</span>
        <div>
          <strong>{productName ? "Your experience matters." : "The first reviews are on their way."}</strong>
          <p>There are no published customer reviews yet. We will only share feedback with permission, and every review will come from a real customer.</p>
          <Link className="text-link" href="/contact">Share your thoughts</Link>
        </div>
      </div>
    </section>
  );
}
