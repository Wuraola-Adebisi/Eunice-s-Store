import SiteShell from "../components/SiteShell";

export const metadata = { title: "Frequently asked questions", description: "Answers about products, orders, delivery and returns at Eunice's Store." };

const questions = [
  ["Can I place an order now?", "Not yet. The catalogue is a design preview with sample products and prices. Checkout is disabled while the Store completes its product, delivery and payment setup."],
  ["Are the products and prices final?", "No. Product names, images, descriptions and prices are placeholders for the storefront review. Confirmed specifications and prices will appear before sales open."],
  ["Where will you deliver?", "The initial delivery area is intended to be Nigeria, subject to confirmed carrier coverage. Selected international destinations may be added later. Delivery zones, charges and estimates will be shown before payment."],
  ["Which payment methods will you accept?", "Secure online payment is planned. Available methods and currencies will be shown at checkout once the payment provider and business account are configured."],
  ["How does the FIRST10 code work?", "The preview lets you enter FIRST10 in your cart to see a 10% calculation on sample prices. It is a design-stage promotion and is not redeemable against a live order yet."],
  ["Can I return an item?", "The final returns process will be published before checkout opens. Your rights under applicable consumer-protection law will continue to apply."],
  ["How can I contact you?", "You can reach the Store through Instagram or TikTok for now. Email hello@eunicestore.com. Support hours are Monday to Friday, 9:00 am–5:00 pm (WAT)."]
];

export default function FAQPage() {
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">Help, without the runaround</span><h1>Good to know.</h1><p>Useful answers about the collection and how shopping with us will work.</p></section>
    <section className="content-page legal-content">
      {questions.map(([question, answer]) => <section className="faq-item" key={question}><h2>{question}</h2><p>{answer}</p></section>)}
    </section>
  </main></SiteShell>;
}
