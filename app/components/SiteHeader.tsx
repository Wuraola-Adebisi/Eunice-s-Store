"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <>
      <div className="announcement">A considered edit of everyday essentials&nbsp; · &nbsp;Complimentary delivery on qualifying orders</div>
      <header className="header">
        <Link className="wordmark" href="/">EUNICE'S STORE</Link>
        <nav className="nav" aria-label="Main navigation">
          <Link href="/shop">Shop</Link>
          <Link href="/about">Our point of view</Link>
          <Link href="/faq">Help</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-link" href="/contact">Contact</Link>
          <Link className="cart-link" href="/cart" aria-label={`Shopping bag with ${count} items`}>Bag <span className="cart-count">{count}</span></Link>
          <button className="mobile-menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
      </header>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        <Link href="/shop" onClick={() => setOpen(false)}>Shop</Link>
        <Link href="/about" onClick={() => setOpen(false)}>Our point of view</Link>
        <Link href="/faq" onClick={() => setOpen(false)}>Help</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>}
    </>
  );
}
