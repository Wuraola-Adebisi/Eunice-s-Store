import SiteShell from "../components/SiteShell";

export const metadata = { title: "FAQs" };

export default function FAQPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">Help, without the runaround</span>
          <h1>GOOD TO KNOW.</h1>
          <p>
            Answers to common questions about shopping with us. We&apos;ll add
            product-specific details as the collection is confirmed.
          </p>
        </section>
        <section className="content-page">
          <h2>Where do you deliver?</h2>
          <p>
            We plan to serve customers in Nigeria and selected international
            destinations. Delivery coverage, timelines and fees will be
            published before orders open.
          </p>
          <h2>Which payment methods will be available?</h2>
          <p>
            We plan to support secure online payments through Paystack, subject
            to supported countries and currencies. Available methods will be
            shown at checkout.
          </p>
          <h2>Can I return an item?</h2>
          <p>
            Our final return and exchange terms will be published before sales
            begin. Please check the Returns page before placing an order.
          </p>
          <h2>How can I contact the store?</h2>
          <p>
            Use the Contact page and we&apos;ll share the official support
            channels once they are configured.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
