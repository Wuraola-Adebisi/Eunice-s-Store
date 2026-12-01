"use client";

import { useEffect, useMemo, useState } from "react";
import { products } from "../lib/products";
import { CartContext } from "./CartContext";
import type { CartLine, CartContextValue } from "../types/cart";

const STORAGE_KEY = "eunices-store-cart";
const MAX_ITEM_QUANTITY = 99;
const validProductIds = new Set(products.map((product) => product.id));

function readStoredCart(): CartLine[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line): line is CartLine =>
      line &&
      typeof line.productId === "string" &&
      validProductIds.has(line.productId) &&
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
    addItem: (productId) => {
      if (!validProductIds.has(productId)) return;
      setItems((current) => {
        const existing = current.find((item) => item.productId === productId);
        return existing
          ? current.map((item) => item.productId === productId
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_ITEM_QUANTITY) }
            : item)
          : [...current, { productId, quantity: 1 }];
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
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
