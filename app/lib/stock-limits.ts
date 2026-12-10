/** At or below this many units, shoppers are told how many are left. */
export const LOW_STOCK = 5;

/** The most a buyer can order of this product right now. Products without a stock count have no limit. */
export const stockLimit = (product: { stock?: number }) => (typeof product.stock === "number" ? Math.max(0, Math.floor(product.stock)) : Infinity);
