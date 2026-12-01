export type ProductTone = "sky" | "butter" | "lilac" | "peach" | "lime";

export type StoreProduct = {
  id: string;
  name: string;
  description: string;
  priceKobo: number;
  currency: "NGN";
  category: string;
  image: string;
  imageAlt: string;
  galleryImages?: string[];
  isFeatured?: boolean;
  availability?: "inStock" | "outOfStock" | "comingSoon";
  /** Solid background colour used behind this product's image and buy panel. */
  tone?: ProductTone;
};

// Two temporary catalogue entries for the current launch range.
// Replace these with the store's confirmed product details when ready.
export const products: StoreProduct[] = [
  { id: "everyday-bedding", name: "The Everyday Set", description: "An easy foundation for a bedroom that feels calm, collected and entirely your own.", priceKobo: 6800000, currency: "NGN", category: "Bed linen", image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg", imageAlt: "Minimal bedding and bedroom styling", tone: "sky" },
  { id: "soft-living", name: "The Soft Living Edit", description: "Thoughtful textures and understated details for the slower parts of the day.", priceKobo: 9200000, currency: "NGN", category: "Home textiles", image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg", imageAlt: "Editorial home and lifestyle styling", tone: "lilac" },
];

export function formatPrice(priceKobo: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(priceKobo / 100);
}
