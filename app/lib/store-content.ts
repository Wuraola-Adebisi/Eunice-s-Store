import { products } from "./products";

// The launch catalogue is intentionally local and limited to the two current products.
export function getStoreProducts() {
  return products.slice(0, 2);
}
