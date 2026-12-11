type ProductTone = "sky" | "butter" | "lilac" | "peach" | "lime";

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
  /** Hidden from the shop, the homepage, search engines and direct links when false. Missing means published. */
  published?: boolean;
  /** Units on hand. Missing means stock is not counted. At zero the product shows as sold out. */
  stock?: number;
  availability?: "inStock" | "outOfStock" | "comingSoon";
  /** Solid background colour used behind this product's image and buy panel. */
  tone?: ProductTone;
  /** Colour preset for this product's page, by id from lib/palettes.ts. Missing means the standard blue and lime. */
  palette?: string;
  /** Short line shown under the name on cards and landing pages. */
  tagline?: string;
  /** Original price in kobo. When higher than priceKobo the product is shown as on sale. */
  compareAtPriceKobo?: number;
  /** Short label shown on product cards, for example "New". Sale is added automatically. */
  badge?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  /** Offers that belong to this product only. Leave a field out to turn that offer off. */
  /** Every Nth unit is free (3 means buy 2, get 1 free). */
  freeUnitEvery?: number;
  /** Units of this product that unlock free delivery for the whole order. */
  freeDeliveryMinUnits?: number;
  /** Real number of pieces sold so far, shown on the product page. Leave empty to hide it. */
  soldCount?: number;
  /** Units of this product that unlock its free gift. */
  giftMinUnits?: number;
  /** Buying this many at once saves bundleSaveKobo, for every full set. Used on low and mid priced products. */
  bundleMinUnits?: number;
  bundleSaveKobo?: number;
  /**
   * The packs shown on the product page, each with its own offers. When this is set it replaces the four
   * "buy this many" fields above, which are only kept so products saved before packs existed still work.
   */
  packs?: PackOffer[];
};

/** One pack on the product page and what it comes with. An order gets the offers of the biggest pack it reaches. */
export type PackOffer = { units: number; freeDelivery?: boolean; gift?: boolean; saveKobo?: number };

export function isOnSale(product: StoreProduct) {
  return typeof product.compareAtPriceKobo === "number" && product.compareAtPriceKobo > product.priceKobo;
}

export function salePercent(product: StoreProduct) {
  if (!isOnSale(product)) return 0;
  return Math.round((1 - product.priceKobo / (product.compareAtPriceKobo as number)) * 100);
}

// Launch catalogue. Photos are placeholders until your own product photography is ready.
// Edit text, prices and images from /admin, which saves over these defaults.
export const products: StoreProduct[] = [
  {
    id: "velvet-cushion",
    bundleMinUnits: 2,
    bundleSaveKobo: 500000,
    name: "Velvet Accent Cushion",
    tagline: "Colour for the sofa, the bed and the corner that needs it.",
    description: "A soft velvet cushion in bold stripes, colour blocks and checks to liven up a sofa, bed or reading chair.",
    priceKobo: 1850000,
    currency: "NGN",
    category: "Cushions",
    image: "/products/cushion/2.jpg",
    imageAlt: "Stack of striped and colour-block velvet cushions",
    galleryImages: ["/products/cushion/1.jpg", "/products/cushion/3.jpg"],
    isFeatured: true,
    availability: "inStock",
    tone: "peach",
    isBestseller: true,
  },
  {
    id: "retro-runner-sneakers",
    giftMinUnits: 1,
    name: "Retro Runner Sneakers",
    tagline: "A white and silver runner that goes with everything.",
    description: "A mesh and leather-look runner in white and silver with a chunky cushioned sole.",
    priceKobo: 5500000,
    currency: "NGN",
    category: "Sneakers",
    image: "/products/sneakers/3.jpg",
    imageAlt: "A pair of white and silver retro running sneakers",
    galleryImages: ["/products/sneakers/4.jpg", "/products/sneakers/2.jpg", "/products/sneakers/1.jpg", "/products/sneakers/5.jpg"],
    isFeatured: true,
    availability: "inStock",
    tone: "sky",
    isNew: true,
  },
  {
    id: "lug-sole-mules",
    giftMinUnits: 1,
    name: "Lug Sole Leather Mules",
    tagline: "The easy slip-on with a sole that makes the outfit.",
    description: "A closed-toe slip-on mule with a glossy finish and a chunky lug sole, in tan or brown croc.",
    priceKobo: 4200000,
    currency: "NGN",
    category: "Mules",
    image: "/products/mules/1.jpg",
    imageAlt: "A pair of tan glossy mules with a black lug sole",
    galleryImages: ["/products/mules/4.jpg", "/products/mules/5.jpg", "/products/mules/2.jpg", "/products/mules/3.jpg"],
    isFeatured: true,
    availability: "inStock",
    tone: "butter",
    isNew: true,
  },
  {
    id: "glow-table-lamp",
    bundleMinUnits: 2,
    bundleSaveKobo: 1000000,
    name: "Glow Sculpted Table Lamp",
    tagline: "A warm, soft light that makes a room feel finished.",
    description: "A sculpted table lamp that gives off a warm, diffused glow, for bedside tables, shelves and desks.",
    priceKobo: 2800000,
    currency: "NGN",
    category: "Lamps",
    image: "/products/lamp/1.jpg",
    imageAlt: "A cream sculpted table lamp glowing on a stack of books",
    galleryImages: ["/products/lamp/2.jpg", "/products/lamp/3.jpg", "/products/lamp/4.jpg", "/products/lamp/5.jpg"],
    isFeatured: true,
    availability: "inStock",
    tone: "lilac",
    isNew: true,
  },
];

export function formatPrice(priceKobo: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(priceKobo / 100);
}
