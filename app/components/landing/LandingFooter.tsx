"use client";

import Wordmark from "../Wordmark";
import Link from "next/link";
import { useStoreData } from "../StoreData";
import PaymentMethods from "../PaymentMethods";

/** A complete footer for pages people reach from an ad: who we are, how to reach us, and the policies. */
export default function LandingFooter() {
  const { settings } = useStoreData();
  const whatsapp = (settings.whatsappNumber || "").replace(/\D/g, "");
  return (
    <footer className="lp-footer">
      <Link href="/" className="footer-brand" aria-label="Eunice's Store home"><Wordmark /></Link>
      {!settings.cac.isPlaceholder && <p>{settings.cac.businessName} · {settings.cac.rcNumber}</p>}
      <p>Questions? <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>{whatsapp && <> or <a href={`https://wa.me/${whatsapp}`}>WhatsApp us</a></>}</p>
      <div className="lp-footer-links">
        <Link href="/shipping">Delivery</Link>
        <Link href="/returns">Returns</Link>
        <Link href="/payments">Payments</Link>
        <Link href="/track-order">Track order</Link>
        <Link href="/faq">FAQs</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/">More from the store</Link>
      </div>
      <PaymentMethods />
      <p>&copy; {new Date().getFullYear()} Eunice&apos;s Store. You pay in naira.</p>
    </footer>
  );
}
