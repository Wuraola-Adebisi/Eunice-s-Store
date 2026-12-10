"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import AnnouncementBar from "../AnnouncementBar";
import CurrencySwitch from "../CurrencySwitch";
import Wordmark from "../Wordmark";
import ScrollProgress from "../ScrollProgress";
import { useCart } from "../useCart";
import { useStoreData } from "../StoreData";

/** A short header for ad traffic: logo, cart and nothing else to wander off to. */
export default function LandingHeader() {
  const { settings } = useStoreData();
  const { count, bump, openDrawer } = useCart();
  return (
    <div className="site-header-wrap">
      <ScrollProgress />
      <AnnouncementBar />
      <header className="header lp-header">
        <Link className="wordmark" href="/" aria-label={`${settings.brand.name} home`}><Wordmark /></Link>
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
