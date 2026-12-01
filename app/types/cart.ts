export type CartLine = { productId: string; quantity: number };

export type CartContextValue = {
  items: CartLine[];
  count: number;
  addItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};
