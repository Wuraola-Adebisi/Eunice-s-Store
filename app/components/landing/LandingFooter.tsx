"use client";

import Wordmark from "../Wordmark";
import Link from "next/link";
import { useStoreData } from "../StoreData";
import { BrandMark, useFocused } from "../HomeLink";
import PaymentMethods from "../PaymentMethods";
import type { PageLink } from "../../lib/page-types";

/** A complete footer for pages people reach from an ad: who we are, how to reach us, and the policies. */
export default function LandingFooter() {
  const { settings, pages } = useStoreData();
  const focused = useFocused();
  const whatsapp = (settings.whatsappNumber || "").replace(/\D/g, "");
  return (
    <footer className="lp-footer">
      <BrandMark className="footer-brand" label={`${settings.brand.name} home`}><Wordmark /></BrandMark>
      {!settings.cac.isPlaceholder && <p>{settings.cac.businessName} · {settings.cac.rcNumber}</p>}
      <p>Questions? <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>{whatsapp && <> or <a href={`https://wa.me/${whatsapp}`}>WhatsApp us</a></>}</p>
      <div className="lp-footer-links">
        {pages.filter((page: PageLink) => page.menu !== "none").map((page: PageLink) => <Link key={page.slug} href={`/${page.slug}`}>{page.title}</Link>)}
        <Link href="/track-order">Track order</Link>
        <Link href="/faq">FAQs</Link>
        {!focused && <Link href="/">More from the store</Link>}
      </div>
      <PaymentMethods />
      <p>&copy; {new Date().getFullYear()} {settings.brand.name}. You pay in naira.</p>
    </footer>
  );
}
