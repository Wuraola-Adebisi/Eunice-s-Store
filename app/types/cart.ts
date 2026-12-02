export type CartLine = { productId: string; quantity: number };

export type CartContextValue = {
  items: CartLine[];
  count: number;
  /** Increments on every add, so the header bag can animate. */
  bump: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};
