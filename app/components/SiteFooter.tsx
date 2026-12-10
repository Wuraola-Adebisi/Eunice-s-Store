import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import CurrencySwitch from "./CurrencySwitch";
import PaymentMethods from "./PaymentMethods";
import Wordmark from "./Wordmark";
import CookiePreferencesButton from "./CookiePreferencesButton";
import { getPageLinks } from "../lib/pages";

export default async function SiteFooter() {
  const links = await getPageLinks();
  const help = links.filter((page) => page.menu === "help");
  const policies = links.filter((page) => page.menu === "policy");
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-signup"><Link href="/" className="footer-brand" aria-label="Eunice's Store home"><Wordmark /></Link><h2>Join the list</h2><p>New pieces, thoughtful finds and little updates from the store.</p><NewsletterForm/></div>
      <div className="footer-links">
        <div><strong>Explore</strong><Link href="/shop">Shop all</Link><Link href="/saved">Saved items</Link></div>
        <div><strong>Customer care</strong><Link href="/faq">FAQs</Link><Link href="/track-order">Order tracking</Link>{help.map((page) => <Link key={page.slug} href={`/${page.slug}`}>{page.title}</Link>)}</div>
        <div><strong>Policies</strong>{policies.map((page) => <Link key={page.slug} href={`/${page.slug}`}>{page.title}</Link>)}<CookiePreferencesButton/></div>
        <div><strong>Follow us</strong><a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="footer-cur"><CurrencySwitch variant="list" /><small>Prices in other currencies are a guide. You pay in naira.</small></div>
      <PaymentMethods />
      <span>© {new Date().getFullYear()} Eunice&apos;s Store</span>
    </div>
  </footer>;
}
