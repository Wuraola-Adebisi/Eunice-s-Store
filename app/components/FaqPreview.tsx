import Link from "next/link";
import { faqs } from "../lib/faq";

export default function FaqPreview() {
  return (
    <section className="section faq-preview" aria-labelledby="faq-heading">
      <div className="faq-preview-intro">
        <h2 id="faq-heading">A few things to know.</h2>
        <p>Short answers about orders, delivery and returns.</p>
        <Link className="text-link" href="/faq">Read all the FAQs</Link>
      </div>
      <div className="faq-list">
        {faqs.slice(0, 4).map(([question, answer], index) => (
          <details key={question} open={index === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
