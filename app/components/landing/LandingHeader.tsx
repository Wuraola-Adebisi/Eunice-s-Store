"use client";

import { ArrowLeft, ShoppingBag } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import AnnouncementBar from "../AnnouncementBar";
import CurrencySwitch from "../CurrencySwitch";
import Wordmark from "../Wordmark";
import ScrollProgress from "../ScrollProgress";
import { useCart } from "../useCart";
import { useStoreData } from "../StoreData";
import { BrandMark, useFocused } from "../HomeLink";

/** A short header for ad traffic: logo, cart and nothing else to wander off to. */
export default function LandingHeader() {
  const { settings } = useStoreData();
  const router = useRouter();
  const pathname = usePathname();
  // Pages other than the product page (terms, delivery, FAQ) need a way back when the logo is not a link.
  const showBack = useFocused() && !pathname.startsWith("/shop/");
  const { count, bump, openDrawer } = useCart();
  return (
    <div className="site-header-wrap">
      <ScrollProgress />
      <AnnouncementBar />
      <header className="header lp-header">
        {showBack && <button type="button" className="icon-button" aria-label="Go back" onClick={() => router.back()}><ArrowLeft size={22} strokeWidth={1.8} aria-hidden="true" /></button>}
        <BrandMark className="wordmark" label={`${settings.brand.name} home`}><Wordmark /></BrandMark>
        <div className="header-actions">
        <CurrencySwitch />
        <button type="button" className="icon-button bag-button" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={openDrawer}>
          <ShoppingBag size={22} strokeWidth={1.8} aria-hidden="true" />
          {count > 0 && <span key={bump} className="icon-badge is-bump">{count}</span>}
        </button>
        </div>
      </header>
    </div>
  );
}
