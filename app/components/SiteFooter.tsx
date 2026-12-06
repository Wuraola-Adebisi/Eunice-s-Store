import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import CookiePreferencesButton from "./CookiePreferencesButton";

export default function SiteFooter() {
  return <footer className="footer scallop-top">
    <div className="footer-top">
      <div className="footer-signup"><h2>Join the list.</h2><p>New pieces, thoughtful finds and little updates from the store.</p><NewsletterForm/></div>
      <div className="footer-links">
        <div><strong>Explore</strong><Link href="/shop">Shop all</Link><Link href="/#collections">Collections</Link><Link href="/shop?sort=newest">New arrivals</Link><Link href="/shop?sort=popular">Bestsellers</Link><Link href="/about">About us</Link></div>
        <div><strong>Customer care</strong><Link href="/contact">Contact us</Link><Link href="/faq">FAQs</Link><Link href="/track-order">Order tracking</Link><Link href="/payments">Payment information</Link><Link href="/shipping">Shipping & delivery</Link></div>
        <div><strong>Policies</strong><Link href="/returns">Returns & refunds</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms & conditions</Link><CookiePreferencesButton/></div>
        <div><strong>Follow us</strong><a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div>
      </div>
    </div>
    <div className="footer-mark"><svg className="footer-doodle footer-doodle-star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z"/></svg><Link className="footer-wordmark" href="/" aria-label="Eunice's Store home">Eunice&apos;s</Link><svg className="footer-doodle footer-doodle-dot" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle cx="24" cy="24" r="9"/></svg></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Eunice&apos;s Store</span><span>Thoughtfully chosen. Never just more.</span></div>
  </footer>;
}
