import SiteShell from "../components/SiteShell";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">We&apos;re listening</span>
          <h1>Let&apos;s talk.</h1>
          <p>
            Questions about a product, an order or the store? Send us a note and we&apos;ll point you in the right direction.
          </p>
        </section>
        <section className="content-page contact-content">
          <div>
            <h2>Customer support</h2>
            <p>
              Email us at <a href="mailto:hello@eunicestore.com">hello@eunicestore.com</a>. We aim to reply Monday to Friday, 9:00 am–5:00 pm (WAT).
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
