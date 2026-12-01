export type StoreProduct = {
  id: string;
  name: string;
  description: string;
  priceKobo: number | null;
  currency: "NGN";
  category: string;
  availability: "preview" | "available";
};

export const products: StoreProduct[] = [
  {
    id: "essential",
    name: "The Essential",
    description: "A considered everyday piece. Full specifications will be published with the confirmed collection.",
    priceKobo: null,
    currency: "NGN",
    category: "First edit",
    availability: "preview",
  },
  {
    id: "signature",
    name: "The Signature",
    description: "A second considered choice. Product details will be confirmed before launch.",
    priceKobo: null,
    currency: "NGN",
    category: "First edit",
    availability: "preview",
  },
];

export function formatPrice(priceKobo: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(priceKobo / 100);
}
