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
        <section className="content-page contact-content">
          <div>
            <h2>Customer support</h2>
            <p>
              Our official email and support hours will be published here before
              the store opens for orders.
            </p>
            <p>
              In the meantime, follow along on social media for new pieces,
              styling ideas and store updates.
            </p>
          </div>
          <div className="contact-socials" aria-label="Follow Eunice's Store">
            <a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">
              <span>Instagram</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">
              <span>TikTok</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
