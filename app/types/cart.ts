export type CartLine = { productId: string; quantity: number; options?: Record<string, string> };

export type CartContextValue = {
  items: CartLine[];
  count: number;
  /** Increments on every add, so the header bag can animate. */
  bump: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, quantity?: number, options?: Record<string, string>) => void;
  /** Lines are identified by lineKey(productId, options). */
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  /** Replaces the whole cart, used when a reminder email link restores a saved cart. */
  replaceItems: (lines: CartLine[]) => void;
};
