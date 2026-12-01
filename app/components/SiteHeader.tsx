"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./useCart";

const navigation = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our point of view" },
  { href: "/faq", label: "Help" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <div className="site-header-wrap">
        <div className="announcement">
          A considered edit of everyday essentials{" "}
          <span aria-hidden="true">·</span> The first collection is taking shape
        </div>

        <header className="header">
          <Link
            className="wordmark"
            href="/"
            aria-label="Eunice&apos;s Store home"
            onClick={() => setOpen(false)}
          >
            EUNICE&apos;S STORE
          </Link>

          <nav className="nav" aria-label="Main navigation">
            {navigation.slice(0, 3).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link className="header-link" href="/contact">
              Contact
            </Link>
            <Link
              className="cart-link"
              href="/cart"
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <span className="cart-link-label">Bag</span>
              <span className="cart-count">{count}</span>
            </Link>

            <button
              className="mobile-menu"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span
                className={open ? "menu-icon is-open" : "menu-icon"}
                aria-hidden="true"
              >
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
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <span className="mobile-nav-heading">
              Where would you like to go?
            </span>
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <p>Thoughtfully chosen. Never just more.</p>
          </nav>
        </>
      )}
    </>
  );
}
