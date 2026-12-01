import SiteShell from "../components/SiteShell";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">We&apos;re listening</span>
          <h1>LET&apos;S TALK.</h1>
          <p>
            Questions about a product, an order or the store? We&apos;ll make it
            easy to get the right answer.
          </p>
        </section>
        <section className="content-page">
          <h2>Customer support</h2>
          <p>
            Our official email and support hours will be published here before
            the store opens for orders.
          </p>
          <p>
            For now, this page is being prepared as part of the store setup.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
