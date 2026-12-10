import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import CurrencySwitch from "./CurrencySwitch";
import PaymentMethods from "./PaymentMethods";
import Wordmark from "./Wordmark";
import CookiePreferencesButton from "./CookiePreferencesButton";

export default function SiteFooter() {
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-signup"><h2>Join the list</h2><p>New pieces, thoughtful finds and little updates from the store.</p><NewsletterForm/></div>
      <div className="footer-links">
        <div><strong>Explore</strong><Link href="/shop">Shop all</Link><Link href="/shipping">Delivery</Link><Link href="/saved">Saved items</Link></div>
        <div><strong>Customer care</strong><Link href="/contact">Contact us</Link><Link href="/faq">FAQs</Link><Link href="/track-order">Order tracking</Link><Link href="/payments">Payment information</Link><Link href="/shipping">Shipping & delivery</Link></div>
        <div><strong>Policies</strong><Link href="/returns">Returns & refunds</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms & conditions</Link><CookiePreferencesButton/></div>
        <div><strong>Follow us</strong><a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div>
      </div>
    </div>
        <Link href="/" className="footer-mark" aria-label="Eunice's Store home"><Wordmark size="xl" /></Link>
    <div className="footer-bottom">
      <div className="footer-cur"><CurrencySwitch variant="list" /><small>Prices in other currencies are a guide. You pay in naira.</small></div>
      <PaymentMethods />
      <span>© {new Date().getFullYear()} Eunice&apos;s Store</span>
    </div>
  </footer>;
}
