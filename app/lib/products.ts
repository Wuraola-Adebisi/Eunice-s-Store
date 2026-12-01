export type StoreProduct = {
  id: string;
  name: string;
  description: string;
  priceKobo: number;
  currency: "NGN";
  category: string;
  image: string;
  imageAlt: string;
  isFeatured?: boolean;
};

export const products: StoreProduct[] = [
  {
    id: "everyday-bedding",
    name: "The Everyday Set",
    description: "An easy foundation for a bedroom that feels calm, collected and entirely your own.",
    priceKobo: 6800000,
    currency: "NGN",
    category: "Bed linen",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg",
    imageAlt: "Minimal bedding and bedroom styling",
  },
  {
    id: "soft-living",
    name: "The Soft Living Edit",
    description: "Thoughtful textures and understated details for the slower parts of the day.",
    priceKobo: 9200000,
    currency: "NGN",
    category: "Home textiles",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Life_-_Fashion_Journal_ap2mps.jpg",
    imageAlt: "Editorial home and lifestyle styling",
  },
  {
    id: "the-gift-edit",
    name: "The Gift Edit",
    description: "A useful, beautiful something for someone who notices the details.",
    priceKobo: 4500000,
    currency: "NGN",
    category: "Gifting",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/The_Tekla_Gift_Shop_ysgnfs.jpg",
    imageAlt: "Curated home and lifestyle gift selection",
  },
  {
    id: "little-details",
    name: "The Little Details",
    description: "Finishing touches that make the everyday feel a little more intentional.",
    priceKobo: 3200000,
    currency: "NGN",
    category: "Accessories",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132812/Tekla_gifts_mj3x26.jpg",
    imageAlt: "Carefully arranged homeware and gift details",
  },
  {
    id: "weekend-reset",
    name: "The Weekend Reset",
    description: "A considered edit for slow starts, fresh sheets and a little time to yourself.",
    priceKobo: 5600000,
    currency: "NGN",
    category: "Bed linen",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132806/926263848620292320_jlrhnz.jpg",
    imageAlt: "Lifestyle product inspiration for the home",
  },
  {
    id: "everyday-rituals",
    name: "Everyday Rituals",
    description: "Useful, tactile pieces that earn their place in your daily routine.",
    priceKobo: 3900000,
    currency: "NGN",
    category: "Home accessories",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132812/1122311169758175058_xnhgkq.jpg",
    imageAlt: "Editorial home accessories and lifestyle inspiration",
  },
];

export function formatPrice(priceKobo: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(priceKobo / 100);
}
