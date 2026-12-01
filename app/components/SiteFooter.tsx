import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function SiteFooter() {
  return (
    <footer className="footer scallop-top">
      <div className="footer-top">
        <div className="footer-signup">
          <h2>Join the list.</h2>
          <p>New pieces and store updates, sent when there is something worth saying.</p>
          <NewsletterForm />
        </div>
        <div className="footer-links">
          <div>
            <strong>Shop</strong>
            <Link href="/shop">Shop all</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/about">Our story</Link>
          </div>
          <div>
            <strong>Support</strong>
            <Link href="/faq">FAQs</Link>
            <Link href="/shipping">Shipping</Link>
            <Link href="/returns">Return policy</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Legal</strong>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
          <div>
            <strong>Community</strong>
            <a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
      </div>
      <div className="footer-mark">
        <svg className="footer-doodle footer-doodle-star" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z" />
        </svg>
        <Link className="footer-wordmark" href="/" aria-label="Eunice's Store home">Eunice&apos;s</Link>
        <svg className="footer-doodle footer-doodle-dot" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" />
          <circle cx="24" cy="24" r="9" />
        </svg>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Eunice&apos;s Store</span>
        <span>Thoughtfully chosen. Never just more.</span>
      </div>
    </footer>
  );
}
