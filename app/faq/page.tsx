import SiteShell from "../components/SiteShell";
import { faqs } from "../lib/faq";

export const metadata = { title: "Frequently asked questions", description: "Answers about products, orders, delivery and returns at Eunice's Store." };


export default function FAQPage() {
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">Help, without the runaround</span><h1>Good to know.</h1><p>Useful answers about the collection and how shopping with us will work.</p></section>
    <section className="content-page legal-content">
      {faqs.map(([question, answer]) => <section className="faq-item" key={question}><h2>{question}</h2><p>{answer}</p></section>)}
    </section>
  </main></SiteShell>;
}
