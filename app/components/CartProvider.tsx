"use client";

import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./CartContext";
import type { CartLine, CartContextValue } from "../types/cart";
import { lineKey } from "../lib/pricing";
import { useStoreData } from "./StoreData";
import { countVisit, rememberVisit } from "../lib/visit-source";

const STORAGE_KEY = "eunices-store-cart";
const MAX_ITEM_QUANTITY = 99;

function readStoredCart(): CartLine[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line): line is CartLine =>
      line &&
      typeof line.productId === "string" &&
      line.productId.length > 0 &&
      line.productId.length <= 120 &&
      Number.isInteger(line.quantity) &&
      line.quantity > 0
    ).map((line) => ({ ...line, options: line.options && typeof line.options === "object" ? line.options : {}, quantity: Math.min(line.quantity, MAX_ITEM_QUANTITY) }));
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage can be unavailable in restricted browser contexts.
    }
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [bump, setBump] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { products } = useStoreData();

  useEffect(() => {
    setItems(readStoredCart());
    setHydrated(true);
    // Notes where this visitor came from (an Instagram link, an ad, a WhatsApp share) so a later sale can be credited to it.
    if (!window.location.pathname.startsWith("/admin")) rememberVisit();
  }, []);

  // Drop lines for products that were removed or hidden, so the count matches what the cart shows.
  useEffect(() => {
    if (!hydrated || products.length === 0) return;
    const known = new Set(products.map((product) => product.id));
    setItems((current) => (current.every((item) => known.has(item.productId)) ? current : current.filter((item) => known.has(item.productId))));
  }, [hydrated, products]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // The cart remains usable for this page session if storage is blocked or full.
    }
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((total, item) => total + item.quantity, 0),
    bump,
    drawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    addItem: (productId, quantity = 1, options = {}) => {
      if (!productId || productId.length > 120) return;
      const amount = Math.max(1, Math.floor(quantity));
      const key = lineKey(productId, options);
      countVisit("add", productId);
      setBump((current) => current + 1);
      setItems((current) => {
        const existing = current.find((item) => lineKey(item.productId, item.options) === key);
        return existing
          ? current.map((item) => lineKey(item.productId, item.options) === key
            ? { ...item, quantity: Math.min(item.quantity + amount, MAX_ITEM_QUANTITY) }
            : item)
          : [...current, { productId, options, quantity: Math.min(amount, MAX_ITEM_QUANTITY) }];
      });
    },
    updateQuantity: (key, quantity) => setItems((current) =>
      quantity < 1
        ? current.filter((item) => lineKey(item.productId, item.options) !== key)
        : current.map((item) => lineKey(item.productId, item.options) === key
          ? { ...item, quantity: Math.min(Math.floor(quantity), MAX_ITEM_QUANTITY) }
          : item)
    ),
    removeItem: (key) => setItems((current) => current.filter((item) => lineKey(item.productId, item.options) !== key)),
    clearCart: () => setItems([]),
    replaceItems: (lines) => setItems(lines.slice(0, 40).map((line) => ({ productId: line.productId, options: line.options ?? {}, quantity: Math.min(Math.max(1, Math.floor(line.quantity)), MAX_ITEM_QUANTITY) }))),
  }), [items, bump, drawerOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
