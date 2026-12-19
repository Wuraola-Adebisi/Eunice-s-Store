import type { ProductRecord } from "./cms";
import { ratingSummary } from "./cms";
import type { StoreSettings } from "./settings";

const SOCIAL_LINKS = ["https://www.instagram.com/_inmyfiles/", "https://www.tiktok.com/@_inmyfiles"];

const absolute = (base: URL, path: string) => (path.startsWith("http") ? path : new URL(path.replace(/^\//, ""), base).toString());
const stock = { inStock: "https://schema.org/InStock", outOfStock: "https://schema.org/OutOfStock", comingSoon: "https://schema.org/PreOrder" } as const;

export function organizationLd(base: URL, settings: StoreSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": absolute(base, "/#store"),
    name: settings.brand.name,
    legalName: settings.cac.isPlaceholder ? undefined : settings.cac.businessName,
    url: base.toString(),
    logo: absolute(base, "/icons/icon-512.png"),
    image: absolute(base, "/opengraph-image.png"),
    email: settings.supportEmail,
    areaServed: { "@type": "Country", name: "Nigeria" },
    currenciesAccepted: "NGN",
    paymentAccepted: "Online card and bank payment",
    sameAs: SOCIAL_LINKS,
  };
}

export function websiteLd(base: URL, settings: StoreSettings) {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": absolute(base, "/#website"), name: settings.brand.name, url: base.toString(), inLanguage: "en-NG", publisher: { "@id": absolute(base, "/#store") } };
}

export function productLd(base: URL, product: ProductRecord, settings: StoreSettings) {
  const rating = ratingSummary(product);
  const images = [product.image, ...(product.galleryImages ?? [])].map((src) => absolute(base, src));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.landing.subheadline || product.description,
    image: images,
    sku: product.id,
    category: product.category,
    brand: { "@type": "Brand", name: settings.brand.name },
    url: absolute(base, `/shop/${product.id}`),
    // Only real reviews go to Google. Placeholder reviews would break its rules on review snippets.
    ...(rating && !product.landing.reviews.some((r) => r.sample) ? { aggregateRating: { "@type": "AggregateRating", ratingValue: rating.average, reviewCount: rating.count } } : {}),
    offers: {
      "@type": "Offer",
      url: absolute(base, `/shop/${product.id}`),
      price: (product.priceKobo / 100).toFixed(2),
      priceCurrency: "NGN",
      itemCondition: "https://schema.org/NewCondition",
      availability: stock[product.availability ?? "inStock"],
      seller: { "@id": absolute(base, "/#store") },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "NG" },
        shippingRate: { "@type": "MonetaryAmount", value: (settings.homeDeliveryFeeKobo / 100).toFixed(2), currency: "NGN" },
        deliveryTime: { "@type": "ShippingDeliveryTime", transitTime: { "@type": "QuantitativeValue", minValue: settings.deliveryDaysMin, maxValue: settings.deliveryDaysMax, unitCode: "DAY" } },
      },
      hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: "NG", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: settings.returnDays },
    },
  };
}

export function breadcrumbLd(base: URL, crumbs: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(base, path) })) };
}

export function faqLd(faqs: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}

export function itemListLd(base: URL, products: ProductRecord[]) {
  return { "@context": "https://schema.org", "@type": "ItemList", name: "Products", itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(base, `/shop/${p.id}`), name: p.name, image: absolute(base, p.image) })) };
}

/**
 * The title and description Google shows for a product page, made from its details when none are typed in admin.
 * They use the words Nigerian shoppers search with: the product name, "price in Nigeria", "buy online" and delivery.
 */
export function seoDefaults(product: ProductRecord, settings: StoreSettings) {
  const price = `₦${(product.priceKobo / 100).toLocaleString("en-NG")}`;
  const title = `${product.name}: price in Nigeria | ${settings.brand.name}`;
  const lead = product.landing.subheadline.split(/(?<=\.)\s/)[0] ?? "";
  const description = `Buy the ${product.name} online in Nigeria for ${price}. ${lead} Delivered to your door or a park near you. Pay securely, return within ${settings.returnDays} days.`;
  return { title, description: description.length > 300 ? `${description.slice(0, 297)}...` : description };
}
