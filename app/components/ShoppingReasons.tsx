import Link from "next/link";

const reasons = [
  {
    number: "01",
    title: "A smaller, better edit.",
    body: "Start with a focused collection instead of having to sort through endless options.",
  },
  {
    number: "02",
    title: "Made for real everyday spaces.",
    body: "Find home pieces that bring a little more calm, character and intention to familiar routines.",
  },
  {
    number: "03",
    title: "Clarity before checkout.",
    body: "We’ll publish confirmed product details, prices and delivery information before orders open.",
  },
];

export default function ShoppingReasons() {
  return (
    <section className="section shopping-reasons" aria-labelledby="shopping-reasons-heading">
      <div className="shopping-reasons-heading">
        <span className="eyebrow">A good place to begin</span>
        <h2 id="shopping-reasons-heading">Less searching.<br />More finding.</h2>
        <p>We’re building a homeware edit around the pieces that make everyday spaces feel considered.</p>
      </div>
      <div className="shopping-reasons-grid">
        {reasons.map((reason) => (
          <article className="shopping-reason" key={reason.number}>
            <span className="shopping-reason-number">{reason.number}</span>
            <h3>{reason.title}</h3>
            <p>{reason.body}</p>
          </article>
        ))}
      </div>
      <div className="shopping-reasons-note">
        <p><strong>A note before you browse:</strong> this is the first storefront preview. Product images, descriptions and prices are placeholders and will be replaced with confirmed details before sales begin.</p>
        <Link className="text-link" href="/faq">Read what to expect</Link>
      </div>
    </section>
  );
}
