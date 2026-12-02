"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "eunices-store-saved";

type WishlistValue = {
  ids: string[];
  count: number;
  has: (productId: string) => boolean;
  toggle: (productId: string) => void;
};

const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(parsed)) setIds(parsed.filter((id): id is string => typeof id === "string" && id.length <= 120));
    } catch {
      // Ignore unreadable or blocked storage.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Saved items stay available for this page session if storage is blocked.
    }
  }, [ids, hydrated]);

  const value = useMemo<WishlistValue>(() => ({
    ids,
    count: ids.length,
    has: (productId) => ids.includes(productId),
    toggle: (productId) => setIds((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]),
  }), [ids]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
