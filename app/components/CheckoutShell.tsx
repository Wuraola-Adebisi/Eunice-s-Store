"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import Wordmark from "./Wordmark";
import { useStoreData } from "./StoreData";
import { BrandMark } from "./HomeLink";
import CurrencySwitch from "./CurrencySwitch";
import CartDrawer from "./CartDrawer";
import FloatingActions from "./FloatingActions";
import CookieConsent from "./CookieConsent";

/** Checkout has one job, so it drops the shop menu and the big footer. */
export default function CheckoutShell({ children }: { children: React.ReactNode }) {
  const { settings } = useStoreData();
  return (
    <div className="site-shell checkout-shell">
      <header className="checkout-bar">
        <BrandMark className="wordmark" label={`${settings.brand.name} home`}><Wordmark /></BrandMark>
        <span className="checkout-secure"><Lock size={16} aria-hidden="true" /> Secure checkout</span>
        <CurrencySwitch />
      </header>
      {children}
      <footer className="checkout-foot">
        <Link href="/returns">Returns</Link>
        <Link href="/shipping">Delivery</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </footer>
      <CartDrawer />
      <FloatingActions />
      <CookieConsent />
    </div>
  );
}
