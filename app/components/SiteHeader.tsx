"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./useCart";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="site-header-wrap">
        <div className="announcement">Thoughtful pieces for everyday living</div>

        <header className="header">
          <nav className="nav" aria-label="Main navigation">
            {navigation.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="wordmark" href="/" aria-label="Eunice's Store home">
            Eunice&apos;s Store
          </Link>

          <div className="header-actions">
            <Link
              className="header-link"
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
            >
              Contact
            </Link>
            <Link
              className="cart-link"
              href="/cart"
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
              aria-current={pathname === "/cart" ? "page" : undefined}
            >
              <span className="cart-link-label">Bag</span>
              <span className="cart-count" aria-live="polite">{count}</span>
            </Link>

            <button
              className="mobile-menu"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className={open ? "menu-icon is-open" : "menu-icon"} aria-hidden="true">
                <span />
                <span />
              </span>
              <span>{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </header>
      </div>

      {open && (
        <>
          <button
            className="mobile-nav-backdrop"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          />
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <span className="mobile-nav-heading">Explore Eunice&apos;s Store</span>
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <p>Thoughtful pieces for everyday living.</p>
          </nav>
        </>
      )}
    </>
  );
}
