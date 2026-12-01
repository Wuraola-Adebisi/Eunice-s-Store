import { sanityClient } from "./sanity";
import { products as mockProducts, type StoreProduct } from "./products";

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

type SanityProduct = {
  id?: string;
  name?: string;
  description?: string;
  price?: number;
  currency?: string;
  category?: string;
  image?: string;
  imageAlt?: string;
  availability?: string;
  isFeatured?: boolean;
};

function mapProduct(item: SanityProduct): StoreProduct | null {
  if (!item.id || !item.name || typeof item.price !== "number" || !item.image) return null;
  return {
    id: item.id,
    name: item.name,
    description: item.description || "",
    priceKobo: Math.round(item.price * 100),
    currency: "NGN",
    category: item.category || "Other",
    image: item.image,
    imageAlt: item.imageAlt || item.name,
  };
}

export async function getStoreProducts(): Promise<StoreProduct[]> {
  if (!sanityClient) return mockProducts;

  try {
    const items = await sanityClient.fetch<SanityProduct[]>(PRODUCTS_QUERY, {}, { next: { revalidate: 60, tags: ["store-products"] } });
    return items.map(mapProduct).filter((item): item is StoreProduct => item !== null);
  } catch (error) {
    console.error("Unable to fetch Sanity products; using the mock catalogue for this request.", error);
    return mockProducts;
  }
}

export async function getStoreProduct(slug: string): Promise<StoreProduct | undefined> {
  const products = await getStoreProducts();
  return products.find((product) => product.id === slug);
}
