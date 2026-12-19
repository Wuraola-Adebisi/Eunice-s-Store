"use client";

import Link from "next/link";
import { BadgeCheck, CreditCard, KeyRound, MessageCircle, PackageX, RotateCcw, ShieldCheck } from "lucide-react";
import Wordmark from "../Wordmark";
import { useStoreData, useText } from "../StoreData";
import { BrandMark, useFocused } from "../HomeLink";
import PaymentMethods from "../PaymentMethods";
import NewsletterForm from "../NewsletterForm";
import CurrencySwitch from "../CurrencySwitch";
import CookiePreferencesButton from "../CookiePreferencesButton";

const ICONS = [CreditCard, KeyRound, ShieldCheck, PackageX, RotateCcw, MessageCircle];

/**
 * The product page footer. It opens with the money-back promise, because we take payment before delivery and people need
 * to know exactly how they are covered. Then the full store footer: the list, help, policies and how to reach us.
 * On ad pages (focused mode) it leaves out links that lead away from the product.
 */
export default function LandingFooter() {
  const { settings, pages } = useStoreData();
  const text = useText();
  const focused = useFocused();
  const whatsapp = (settings.whatsappNumber || "").replace(/\D/g, "");
  const help = pages.filter((p) => p.menu === "help");
  const policies = pages.filter((p) => p.menu === "policy");
  const promises = text("foot.promises").split("\n").map((line) => line.split("|").map((part) => part.trim())).filter(([title]) => title);

  return (
    <footer className="footer lp-footer-full">
      <section className="foot-promise" aria-labelledby="foot-promise-title">
        <div className="foot-promise-head">
          <span className="foot-promise-badge" aria-hidden="true"><ShieldCheck size={28} /></span>
          <h2 id="foot-promise-title">{text("foot.promiseTitle")}</h2>
          <p>{text("foot.promiseLead")}</p>
        </div>
        <ul className="foot-promise-grid">
          {promises.map(([title, body], i) => {
            const Icon = ICONS[i % ICONS.length];
            return <li key={title}><span className="foot-promise-icon" aria-hidden="true"><Icon size={20} /></span><strong>{title}</strong>{body && <span>{body}</span>}</li>;
          })}
        </ul>
        <div className="foot-promise-foot">
          {!settings.cac.isPlaceholder && <p className="foot-cac"><BadgeCheck size={18} aria-hidden="true" /> Registered with the Corporate Affairs Commission: {settings.cac.businessName}, {settings.cac.rcNumber}</p>}
          <Link className="foot-promise-link" href="/returns">{text("foot.promiseLink")}</Link>
        </div>
      </section>

      <div className="footer-top">
        <div className="footer-signup">
          <BrandMark className="footer-brand" label={`${settings.brand.name} home`}><Wordmark /></BrandMark>
          <h2>{text("foot.joinTitle")}</h2><p>{text("foot.joinText")}</p><NewsletterForm />
        </div>
        <div className="footer-links">
          {!focused && <div><strong>Explore</strong><Link href="/shop">Shop all</Link><Link href="/saved">Saved items</Link><Link href="/">Home</Link></div>}
          <div><strong>Customer care</strong><Link href="/faq">FAQs</Link><Link href="/track-order">Track your order</Link>{help.map((page) => <Link key={page.slug} href={`/${page.slug}`}>{page.title}</Link>)}</div>
          <div><strong>Policies</strong>{policies.map((page) => <Link key={page.slug} href={`/${page.slug}`}>{page.title}</Link>)}<CookiePreferencesButton /></div>
          <div><strong>Talk to us</strong>{whatsapp && <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(text("foot.whatsapp"))}`} target="_blank" rel="noopener">WhatsApp ↗</a>}<a href={`mailto:${settings.supportEmail}`}>Email us</a><a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-cur"><CurrencySwitch variant="list" /><small>Prices in other currencies are a guide. You pay in naira.</small></div>
        <PaymentMethods />
        <span>© {new Date().getFullYear()} {settings.brand.name}</span>
      </div>
    </footer>
  );
}
