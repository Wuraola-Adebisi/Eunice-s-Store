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
  /** Video links (for example from Cloudinary). They play muted in the gallery and the close-up row. */
  videos?: string[];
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
    id: "cold-press-juicer",
    name: "Ninja Cold Press Juicer",
    tagline: "Fresh juice and wellness shots at home, without the pulp clogging up.",
    description: "The Ninja JC151 slow juicer. A 150 W motor turns a 9-segment auger that presses fruit and vegetables instead of shredding them, with an anti-clog filter and two pulp settings.",
    // Placeholder price. Set the real one in admin.
    priceKobo: 29500000,
    currency: "NGN",
    category: "Kitchen",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171686/Ninja_Cold_Press_Juicer_2-Speed_Slow_Masticating_Gray_m2qkpo.jpg",
    imageAlt: "Ninja Cold Press Juicer in grey",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171700/Ninja_Cold_Press_Juicer_Fresh_Juice_at_Home_w4hlr6.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171686/Freshness_Reimagined_The_Ninja_Cold_Press_Juicer_That_Turns_Everyday_Produce_Into_Liquid_Gold_z4qfeg.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171701/Ninja_Cold_Press_Juicer_with_Anti-Clog_Filter_JC151UK_f2idnq.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171700/Ninja_JC151_NeverClog_Cold_Press_Juicer_glf0uc.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171700/Slow_Juicer_von_Ninja_jzwwkd.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797171701/Slow_Juicer_von_Ninja_vigbut.jpg",
    ],
    videos: [
      "https://res.cloudinary.com/dnkfg07ov/video/upload/v1797171696/Make_your_nutrient_pack_juice_and_wellness_shots_with_the_UK_Cold_Press_Juicer_khrjgr.mp4",
      "https://res.cloudinary.com/dnkfg07ov/video/upload/v1797171693/4b35a4ddb1721ee3d9ceac080f7273f8_720w_s0ohax.mp4",
      "https://res.cloudinary.com/dnkfg07ov/video/upload/v1797171698/Download_zp2kvp.mp4",
    ],
    isFeatured: true,
    availability: "inStock",
    tone: "lime",
    isBestseller: true,
  },
  {
    id: "roomba-robot-vacuum",
    name: "iRobot Roomba Plus 504 Robot Vacuum",
    tagline: "Vacuums the floors on its own, then empties itself into the dock.",
    description: "The iRobot Roomba Plus 504 Vac with AutoEmpty dock. LiDAR mapping, AI obstacle avoidance and dual rubber brushes for carpets and hard floors, with up to 75 days before you empty the bag.",
    // Placeholder price. Set the real one in admin.
    priceKobo: 125000000,
    currency: "NGN",
    category: "Home",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797173174/iRobot_Roomba_Plus_504_Vac_lxksw6.jpg",
    imageAlt: "iRobot Roomba Plus 504 robot vacuum with its AutoEmpty dock",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797173175/These_new_Roombas_aren_t_the_robots_I_know_and____phjerw.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797173175/Best_Robot_Vacuum_Cleaners_2026___Smart_Automatic_Home_Cleaning_for_Pet_Hair_Carpets_tbonej.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797173175/666814288615655866_j6dcbm.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797173191/iRobot_Roomba_j7_Self-Emptying_Robot_Vacuum_wzkqew.jpg",
    ],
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
