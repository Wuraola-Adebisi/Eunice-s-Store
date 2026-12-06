import NewsletterForm from "./NewsletterForm";

export default function NewsletterSection() {
  return (
    <section className="newsletter-section" aria-labelledby="news-heading">
      <h2 id="news-heading">Get offers first</h2>
      <p>Join the list for new arrivals, restocks and launch offers.</p>
      <NewsletterForm />
    </section>
  );
}
