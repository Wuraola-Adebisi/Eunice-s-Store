"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Search, ShoppingBag, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import SearchOverlay from "./SearchOverlay";
import { useCart } from "./useCart";
import { useDialog } from "./useDialog";
import { useWishlist } from "./WishlistProvider";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

const ANNOUNCE_KEY = "eunices-store-announcement";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [announcementHidden, setAnnouncementHidden] = useState(false);
  const pathname = usePathname();
  const { count, bump, openDrawer } = useCart();
  const { count: savedCount } = useWishlist();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const menuRef = useDialog(menuOpen, closeMenu);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(ANNOUNCE_KEY) === "hidden") setAnnouncementHidden(true);
    } catch {
      // Session storage can be unavailable; the bar simply shows.
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--announce-height", announcementHidden ? "0px" : "34px");
  }, [announcementHidden]);

  useEffect(() => {
    function onScroll() {
      setCompact(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function hideAnnouncement() {
    setAnnouncementHidden(true);
    try {
      window.sessionStorage.setItem(ANNOUNCE_KEY, "hidden");
    } catch {
      // Ignore storage errors.
    }
  }

  return (
    <>
      <div className="site-header-wrap">
        {!announcementHidden && (
          <div className="announcement">
            <span>Thoughtful pieces for everyday living</span>
            <button type="button" className="announcement-close" aria-label="Dismiss announcement" onClick={hideAnnouncement}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        <header className={compact ? "header is-compact" : "header"}>
          <nav className="nav" aria-label="Main navigation">
            {navigation.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
            ))}
          </nav>

          <Link className="wordmark" href="/" aria-label="Eunice's Store home">Eunice&apos;s Store</Link>

          <div className="header-actions">
            <Link className="header-link" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>Contact</Link>
            <button type="button" className="icon-button" aria-label="Search the shop" onClick={() => setSearchOpen(true)}>
              <Search size={22} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <Link className="icon-button saved-link" href="/saved" aria-label={`Saved items, ${savedCount}`}>
              <Heart size={22} strokeWidth={1.9} aria-hidden="true" />
              {savedCount > 0 && <span className="icon-badge">{savedCount}</span>}
            </Link>
            <button type="button" className="icon-button bag-button" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={openDrawer}>
              <ShoppingBag size={22} strokeWidth={1.9} aria-hidden="true" />
              {count > 0 && <span key={bump} className={bump > 0 ? "icon-badge is-bump" : "icon-badge"}>{count}</span>}
            </button>
            <button
              className="mobile-menu"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="menu-icon" aria-hidden="true"><span /><span /></span>
              <span>Menu</span>
            </button>
          </div>
        </header>
      </div>

      {menuOpen && (
        <div ref={menuRef} id="mobile-menu" className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1}>
          <div className="menu-top">
            <Link className="wordmark" href="/" onClick={closeMenu}>Eunice&apos;s Store</Link>
            <button type="button" className="icon-button" aria-label="Close menu" onClick={closeMenu}><X size={26} aria-hidden="true" /></button>
          </div>
          <button type="button" className="menu-search" onClick={() => { closeMenu(); setSearchOpen(true); }}>
            <Search size={20} aria-hidden="true" /> Search the shop
          </button>
          <nav className="menu-links" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMenu} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
            ))}
            <Link href="/saved" onClick={closeMenu}>Saved{savedCount > 0 ? ` (${savedCount})` : ""}</Link>
          </nav>
          <div className="menu-foot">
            <a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  );
}
