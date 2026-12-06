import Link from "next/link";
import { faqs } from "../lib/faq";

export default function FaqPreview() {
  return (
    <section className="section faq-preview" aria-labelledby="faq-heading">
      <div className="faq-preview-intro">
        <h2 id="faq-heading">Questions, answered</h2>
        <p>Short answers about orders, delivery and returns.</p>
        <Link className="text-link" href="/faq">Read all FAQs</Link>
      </div>
      <div className="faq-list">
        {faqs.slice(0, 5).map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
