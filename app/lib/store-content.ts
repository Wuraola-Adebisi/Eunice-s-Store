import { sanityClient } from "./sanity";
import { products as mockProducts, type StoreProduct } from "./products";

const MAX_LAUNCH_PRODUCTS = 2;

const PRODUCTS_QUERY = `*[_type == "product" && isActive == true && defined(slug.current)] | order(sortOrder asc, _createdAt desc) {
  "id": slug.current,
  name,
  "description": coalesce(shortDescription, description, ""),
  price,
  currency,
  "category": category->title,
  "image": image.asset->url,
  "imageAlt": image.alt,
  availability,
  isFeatured
}`;

const HOMEPAGE_QUERY = `*[_type == "homePage" && _id == "homePage"][0] {
  heroEyebrow, heroTitle, heroDescription,
  "heroImage": heroImage.asset->url, "heroImageAlt": heroImage.alt,
  offerEnabled, offerEyebrow, offerTitle, offerDescription,
  "offerImage": offerImage.asset->url, "offerImageAlt": offerImage.alt, offerCode
}`;

export type HomepageContent = {
  heroEyebrow?: string; heroTitle?: string; heroDescription?: string;
  heroImage?: string; heroImageAlt?: string; offerEnabled?: boolean;
  offerEyebrow?: string; offerTitle?: string; offerDescription?: string;
  offerImage?: string; offerImageAlt?: string; offerCode?: string;
};

type SanityProduct = {
  id?: string; name?: string; description?: string; price?: number;
  currency?: string; category?: string; image?: string; imageAlt?: string;
  availability?: "inStock" | "outOfStock" | "comingSoon"; isFeatured?: boolean;
};

function mapProduct(item: SanityProduct): StoreProduct | null {
  if (!item.id || !item.name || typeof item.price !== "number" || !item.image) return null;
  return {
    id: item.id, name: item.name, description: item.description || "",
    priceKobo: Math.round(item.price * 100), currency: "NGN",
    category: item.category || "Other", image: item.image,
    imageAlt: item.imageAlt || item.name, isFeatured: item.isFeatured === true,
    availability: item.availability || "inStock",
  };
}

export async function getStoreProducts(): Promise<StoreProduct[]> {
  if (!sanityClient) return mockProducts.slice(0, MAX_LAUNCH_PRODUCTS);
  try {
    const items = await sanityClient.fetch<SanityProduct[]>(PRODUCTS_QUERY, {}, { next: { revalidate: 60, tags: ["store-products"] } });
    return items.map(mapProduct).filter((item): item is StoreProduct => item !== null).slice(0, MAX_LAUNCH_PRODUCTS);
  } catch (error) {
    console.error("Unable to fetch Sanity products; using the mock catalogue for this request.", error);
    return mockProducts.slice(0, MAX_LAUNCH_PRODUCTS);
  }
}

export async function getHomepageContent(): Promise<HomepageContent | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<HomepageContent | null>(HOMEPAGE_QUERY, {}, { next: { revalidate: 60, tags: ["store-homepage"] } });
  } catch (error) {
    console.error("Unable to fetch Sanity homepage content; using the built-in homepage copy.", error);
    return null;
  }
}
