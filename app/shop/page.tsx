import SiteShell from "../components/SiteShell";
import ShopCatalogue from "../components/ShopCatalogue";
import { getStorefrontProducts, getSettings, toClientProduct } from "../lib/cms";
import type { ClientProduct } from "../components/StoreData";

export const metadata = { title: "Shop all products", description: "Browse velvet cushions, sneakers, mules and lamps from Eunice's Store. Filter by price and availability, then pay online with park pickup or home delivery.", alternates: { canonical: "/shop" } };
const sorts = ["featured", "newest", "popular", "price-asc", "price-desc"] as const;

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ sort?: string; category?: string }> }) {
  const { sort, category } = await searchParams;
  const [records, settings] = await Promise.all([getStorefrontProducts(), getSettings()]);
  const products: ClientProduct[] = records.map(toClientProduct);
  return (
    <SiteShell>
      <main>
        <section className="page-hero"><h1>Shop</h1><p>{settings.freeDelivery ? "Free delivery on every order." : "Pay online, with park pickup or home delivery."}</p></section>
        <ShopCatalogue products={products} initialSort={(sorts as readonly string[]).includes(sort ?? "") ? (sort as (typeof sorts)[number]) : "featured"} initialCategory={category} />
      </main>
    </SiteShell>
  );
}
