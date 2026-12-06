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

// Mock launch catalogue. Product imagery is reused until individual photography is ready.
export const products: StoreProduct[] = [
  {
    id: "everyday-bedding",
    name: "The Everyday Set",
    description: "An easy, relaxed bedding set made for the everyday reset.",
    priceKobo: 6800000,
    currency: "NGN",
    category: "Bed linen",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg",
    imageAlt: "A softly layered neutral bed",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg",
    ],
    tone: "sky",
  },
  {
    id: "soft-living",
    name: "The Soft Living Edit",
    description: "A mix of soft home accents to bring warmth and texture to your space.",
    priceKobo: 9200000,
    currency: "NGN",
    category: "Home textiles",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
    imageAlt: "A warm, softly styled living space",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
    ],
    tone: "lilac",
  },
  {
    id: "sunday-throw",
    name: "The Sunday Throw",
    description: "A cosy finishing layer for the sofa, the bed or a slow evening in.",
    priceKobo: 5400000,
    currency: "NGN",
    category: "Throws & blankets",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
    imageAlt: "A softly layered home textile detail",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
    ],
    tone: "butter",
  },
];

export function formatPrice(priceKobo: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(priceKobo / 100);
}
