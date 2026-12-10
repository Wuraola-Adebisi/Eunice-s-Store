"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { buildNavigation } from "../lib/navigation";
import { useStoreData } from "./StoreData";
import AnnouncementBar from "./AnnouncementBar";
import CurrencySwitch from "./CurrencySwitch";
import Wordmark from "./Wordmark";
import SearchOverlay from "./SearchOverlay";
import { useCart } from "./useCart";
import { useDialog } from "./useDialog";
import { useWishlist } from "./WishlistProvider";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const { products, pages, settings } = useStoreData();
  const mainNavigation = buildNavigation(products, pages);
  const { count, bump, openDrawer } = useCart();
  const { count: savedCount } = useWishlist();
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const menuRef = useDialog(menuOpen, closeMenu);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

  return <>
    <div className="site-header-wrap">
      <AnnouncementBar />
      <header className="header">
        <button className="mobile-menu" type="button" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}><Menu size={24} strokeWidth={1.8} aria-hidden="true" /></button>
        <Link className="wordmark" href="/" aria-label={`${settings.brand.name} home`}><Wordmark /></Link>
        <nav className="nav" aria-label="Main navigation">
          {mainNavigation.map((item) => item.children ? (
            <div className="nav-item has-menu" key={item.label}>
              <Link href={item.href} aria-haspopup="true">{item.label}<ChevronDown size={14} strokeWidth={2} aria-hidden="true" /></Link>
              <div className="nav-menu">{item.children.map((child) => <Link key={child.href} href={child.href}>{child.label}</Link>)}</div>
            </div>
          ) : (
            <div className="nav-item" key={item.label}><Link href={item.href} className={item.label === "Sale" ? "is-sale" : undefined}>{item.label}</Link></div>
          ))}
        </nav>
        <div className="header-actions">
          <CurrencySwitch />
          <button type="button" className="icon-button" aria-label="Search the shop" onClick={() => setSearchOpen(true)}><Search size={22} strokeWidth={1.8} aria-hidden="true"/></button>
          <Link className="icon-button saved-link" href="/saved" aria-label={`Saved items, ${savedCount}`}><Heart size={22} strokeWidth={1.8} aria-hidden="true"/>{savedCount > 0 && <span className="icon-badge">{savedCount}</span>}</Link>
          <button type="button" className="icon-button bag-button" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={openDrawer}><ShoppingBag size={22} strokeWidth={1.8} aria-hidden="true"/>{count > 0 && <span key={bump} className="icon-badge is-bump">{count}</span>}</button>
        </div>
      </header>
    </div>
    {menuOpen && <div ref={menuRef} id="mobile-menu" className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1}>
      <div className="menu-top"><Link className="wordmark" href="/" onClick={closeMenu} aria-label={`${settings.brand.name} home`}><Wordmark /></Link><button type="button" className="icon-button" aria-label="Close menu" onClick={closeMenu}><X size={24} aria-hidden="true"/></button></div>
      <button type="button" className="menu-search" onClick={() => { closeMenu(); setSearchOpen(true); }}><Search size={20} aria-hidden="true"/> Search the shop</button>
      <div className="menu-currency"><CurrencySwitch variant="list" /></div>
      <nav className="menu-links" aria-label="Mobile navigation">
        {mainNavigation.map((item) => item.children ? (
          <details key={item.label} open={item.label === "Shop"}>
            <summary>{item.label}<ChevronDown size={18} aria-hidden="true"/></summary>
            <div>{item.children.map((child) => <Link key={child.href} href={child.href} onClick={closeMenu}>{child.label}</Link>)}</div>
          </details>
        ) : (
          <Link key={item.label} href={item.href} className={item.label === "Sale" ? "is-sale" : undefined} onClick={closeMenu}>{item.label}</Link>
        ))}
        <Link href="/saved" onClick={closeMenu}>Saved{savedCount > 0 ? ` (${savedCount})` : ""}</Link>
      </nav>
      <div className="menu-foot"><a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok</a></div>
    </div>}
    <SearchOverlay open={searchOpen} onClose={closeSearch}/>
  </>;
}
