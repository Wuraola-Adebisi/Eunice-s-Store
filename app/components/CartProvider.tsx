"use client";

import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./CartContext";
import type { CartLine, CartContextValue } from "../types/cart";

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
    ).map((line) => ({ ...line, quantity: Math.min(line.quantity, MAX_ITEM_QUANTITY) }));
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

  useEffect(() => {
    setItems(readStoredCart());
    setHydrated(true);
  }, []);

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
    addItem: (productId, quantity = 1) => {
      if (!productId || productId.length > 120) return;
      const amount = Math.max(1, Math.floor(quantity));
      setBump((current) => current + 1);
      setItems((current) => {
        const existing = current.find((item) => item.productId === productId);
        return existing
          ? current.map((item) => item.productId === productId
            ? { ...item, quantity: Math.min(item.quantity + amount, MAX_ITEM_QUANTITY) }
            : item)
          : [...current, { productId, quantity: Math.min(amount, MAX_ITEM_QUANTITY) }];
      });
    },
    updateQuantity: (productId, quantity) => setItems((current) =>
      quantity < 1
        ? current.filter((item) => item.productId !== productId)
        : current.map((item) => item.productId === productId
          ? { ...item, quantity: Math.min(Math.floor(quantity), MAX_ITEM_QUANTITY) }
          : item)
    ),
    removeItem: (productId) => setItems((current) => current.filter((item) => item.productId !== productId)),
    clearCart: () => setItems([]),
  }), [items, bump, drawerOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
