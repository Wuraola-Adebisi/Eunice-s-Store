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
  /** You get a low stock email when the count drops to this many. Missing means 5. */
  lowStockAt?: number;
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
  /**
   * Other products offered as tick-box extras in the buy box, by address, for example ["dr-isla-milk-storage-bags"].
   * Each one is added to the cart at its own price. Hidden ones and sold-out ones are skipped.
   */
  addOns?: string[];
  /** Why someone would add this product as an extra, shown under its name in another product's buy box. Falls back to the tagline. */
  addOnNote?: string;
  /**
   * True for feeding bottles, teats and pacifiers. Nigerian rules (NAFDAC 2019) bar promoting them, so they are left out of
   * suggestions, "you might like" shelves, extras and offers. They can still be bought from their own page and the shop.
   */
  noPromo?: boolean;
};

/** One pack on the product page and what it comes with. An order gets the offers of the biggest pack it reaches. */
/**
 * `saveKobo` is money off the pack. `savePercent` is a percentage off the pack's full price, for example 10.
 * When both are set the percentage is used.
 */
export type PackOffer = { units: number; freeDelivery?: boolean; gift?: boolean; saveKobo?: number; savePercent?: number };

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
    id: "cherry-shoulder-bag",
    name: "Cherry Shoulder Bag",
    tagline: "A small, deep cherry shoulder bag that tucks under your arm and goes with everything.",
    description: "A compact shoulder bag in glossy cherry red faux leather, with a zip top, a short strap that sits under the arm and a cherry charm.",
    // Placeholder price. Set the real one in admin.
    priceKobo: 2800000,
    currency: "NGN",
    category: "Bags",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797456267/elegant_Cheri_Maroon_bag_for_girls_ueb9b6.jpg",
    imageAlt: "Cherry red shoulder bag",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797456272/Burgundy_Cherry_Shoulder_Bag___Trendy_Aesthetic_Handbag_fiut6b.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797456271/Black_Cherry_Charm_Shoulder_Bag___Trendy_Casual_Handbag_hiynkj.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797456272/Rose_seek_woman_Pu_leather_bag_zipper_purse_cute_under_arm_bag_knc3dh.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797456272/ssk0yuwlhrpyxg0vaekg.jpg",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797456272/1102889396330867388_crcjmv.jpg",
    ],
    isFeatured: true,
    availability: "inStock",
    tone: "peach",
    isNew: true,
    palette: "black-cherry",
  },
  {
    id: "dr-isla-wearable-breast-pump",
    name: "Dr Isla Wearable Breast Pump",
    tagline: "Pump hands free, inside your bra, while you get on with your day.",
    description: "A quiet, cordless breast pump that sits inside your bra. 4 modes, 12 suction levels, a 1600mAh battery that charges by USB-C and 19 mm and 24 mm inserts in the box.",
    // Placeholder prices. Set the real ones in admin.
    priceKobo: 5800000,
    currency: "NGN",
    category: "Mum and baby",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789083/Ab614b4059b494fb5a97ece88e77fdb7cS.jpg_960x960q75.jpg__iluwpc.avif",
    imageAlt: "The Dr Isla wearable breast pump in pink, with its digital display on top",
    galleryImages: [
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/S99cf5c03fc274578a81663e95ecd0a08Y_tynnvj.avif",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/Sda09cc6b95c84141bd008b18d31655bdg_ldrwry.avif",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/A065b46d2aa5e4e73b7a38372e05238f6z.jpg_960x960q75.jpg__uo32ac.avif",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789083/A9554e51e76594f3eab6f07ca4b8fb0ffZ.jpg_960x960q75.jpg__o6jhfu.avif",
      "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789085/Sa2536b5d7614440cbf69d033aa8de54ah_pxvbvg.avif",
    ],
    // ac_none takes the sound out of the video itself, so it stays silent even when opened full screen.
    videos: ["https://res.cloudinary.com/dnkfg07ov/video/upload/ac_none/v1797789141/0ad1c5d6-8fd4-47d3-9b01-dc00eb241a54-h265-hd_rkbuw5.mp4"],
    isFeatured: true,
    availability: "inStock",
    tone: "sky",
    palette: "baby-blue",
    isNew: true,
    // Two pumps means both sides at once. The pair saves money and comes with a free box of storage bags.
    packs: [{ units: 1 }, { units: 2, saveKobo: 1000000, gift: true }],
    addOns: ["dr-isla-milk-storage-bags", "lansinoh-milk-storage-bags", "mamijoy-milk-storage-bags"],
  },
  {
    id: "dr-isla-milk-storage-bags",
    addOnNote: "So no drop you pump goes to waste.",
    name: "Dr Isla Breast Milk Storage Bags",
    tagline: "Every drop you pumped, sealed, labelled and safe in the freezer.",
    description: "A box of 30 pre-sterilised 250 ml breast milk storage bags with a double zip seal, a write-on label, a measuring scale and a pen in the box.",
    // Placeholder price. Set the real one in admin.
    priceKobo: 600000,
    currency: "NGN",
    category: "Mum and baby",
    image: "/products/milk-bags/1.jpg",
    imageAlt: "Dr Isla breast milk storage bag filled with milk, standing beside a pen",
    galleryImages: ["/products/milk-bags/2.jpg", "/products/milk-bags/3.jpg", "/products/milk-bags/4.jpg"],
    isFeatured: false,
    availability: "inStock",
    tone: "sky",
    palette: "baby-blue",
    isNew: true,
    // Bags run out every few weeks, so the bigger pack is the one to push. It comes with the baby tongue cleaner as a gift.
    packs: [{ units: 1 }, { units: 3, saveKobo: 150000, gift: true }],
  },
  {
    id: "lansinoh-wearable-breast-pump",
    name: "Lansinoh Wearable Breast Pump (Double)",
    tagline: "Lansinoh's hands-free pump for both sides, with 4 flange sizes in the box.",
    description: "Lansinoh's double wearable electric breast pump: two cordless hubs with 8 oz cups, 3 pumping styles, 8 suction levels and 4 flange sizes.",
    // Hidden until stock from a genuine Lansinoh source is in hand and real photos are added. The photo is a stand-in
    // (it shows a different Lansinoh pump). Placeholder price. Set the real one in admin.
    published: false,
    priceKobo: 39500000,
    currency: "NGN",
    category: "Mum and baby",
    image: "/products/lansinoh-bags/6.jpg",
    imageAlt: "Lansinoh breast pump",
    isFeatured: false,
    availability: "inStock",
    tone: "lilac",
    palette: "baby-blue",
    isNew: true,
    // It is already a pair, so there is no pack. Storage bags are offered as an extra instead.
    addOns: ["lansinoh-milk-storage-bags", "dr-isla-milk-storage-bags"],
  },
  {
    id: "lansinoh-milk-storage-bags",
    addOnNote: "Double zip seal, and they freeze flat to save space.",
    name: "Lansinoh Breastmilk Storage Bags",
    tagline: "The bags hospitals and mums trust, now delivered to your door.",
    description: "A box of 50 pre-sterilised Lansinoh breastmilk storage bags, 180 ml each, with a double zip seal, a write-on label and a pour spout.",
    // Placeholder price. Set the real one in admin. Only sell stock from Lansinoh or an authorised seller.
    priceKobo: 1800000,
    currency: "NGN",
    category: "Mum and baby",
    image: "/products/lansinoh-bags/1.jpg",
    imageAlt: "A box of 50 Lansinoh breastmilk storage bags",
    galleryImages: ["/products/lansinoh-bags/2.jpg", "/products/lansinoh-bags/3.jpg", "/products/lansinoh-bags/4.jpg", "/products/lansinoh-bags/5.jpg", "/products/lansinoh-bags/6.jpg", "/products/lansinoh-bags/7.jpg"],
    isFeatured: false,
    availability: "inStock",
    tone: "lilac",
    palette: "baby-blue",
    isNew: true,
    packs: [{ units: 1 }, { units: 2, savePercent: 10 }],
  },
  {
    id: "mamijoy-milk-storage-bags",
    addOnNote: "Bigger 250 ml bags for long pumping sessions.",
    name: "Mamijoy Breast Milk Storage Bags",
    tagline: "Big 250 ml bags at an easy price, for mums who pump a lot.",
    description: "A box of 30 sterilised 250 ml breast milk storage bags with a leak-proof seal, BPA free, with a pen in the box.",
    // Placeholder price. Set the real one in admin.
    priceKobo: 550000,
    currency: "NGN",
    category: "Mum and baby",
    image: "/products/mamijoy-bags/1.jpg",
    imageAlt: "A box of Mamijoy breast milk storage bags with a pen",
    isFeatured: false,
    availability: "inStock",
    tone: "sky",
    palette: "baby-blue",
    isNew: true,
    packs: [{ units: 1 }, { units: 3, savePercent: 10 }],
  },
  {
    id: "glass-feeding-bottle",
    name: "Glass Baby Feeding Bottle",
    tagline: "Warm the milk you stored and feed from glass, with a soft, slow-flow teat.",
    description: "A glass feeding bottle with a soft silicone teat, for expressed milk or formula.",
    // Hidden until real photos, sizes and a price are added in admin. The photo is only a stand-in.
    published: false,
    priceKobo: 950000,
    currency: "NGN",
    category: "Mum and baby",
    image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789083/A9554e51e76594f3eab6f07ca4b8fb0ffZ.jpg_960x960q75.jpg__o6jhfu.avif",
    imageAlt: "A baby feeding bottle filled with breast milk",
    isFeatured: false,
    availability: "inStock",
    tone: "sky",
    palette: "baby-blue",
    isNew: true,
    // Nigerian rules (NAFDAC 2019) bar discounts, tie-in sales and promotion of feeding bottles, teats and pacifiers.
    // So this one has no packs and no extras, and is never suggested or offered as an extra. Keep it out of ads too.
    noPromo: true,
  },
  {
    id: "baby-pacifier",
    name: "Baby Pacifier",
    tagline: "A soft silicone soother for fussy moments and bedtime.",
    description: "A soft silicone pacifier with a shield that lets air through, and a cover to keep it clean in your bag.",
    // Hidden until real photos and a price are added in admin. The photo is only a stand-in.
    published: false,
    priceKobo: 450000,
    currency: "NGN",
    category: "Mum and baby",
    image: "/products/milk-bags/1.jpg",
    imageAlt: "Baby pacifier",
    isFeatured: false,
    availability: "inStock",
    tone: "sky",
    palette: "baby-blue",
    isNew: true,
    // Same rule as the bottle: no packs, no offers, never suggested, no ads.
    noPromo: true,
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
