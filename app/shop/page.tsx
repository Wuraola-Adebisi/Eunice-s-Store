import SiteShell from "../components/SiteShell";
import ShopCatalogue from "../components/ShopCatalogue";
import { getStoreProducts } from "../lib/store-content";

export const metadata = { title: "Shop the collection" };

export default async function ShopPage() {
  const products = await getStoreProducts();

  return (
    <SiteShell>
      <main>
        <section className="page-hero shop-hero">
          <span className="eyebrow">The collection · Edit no. 01</span>
          <h1>THE GOOD<br />LIVING EDIT.</h1>
          <p>Pieces for softer mornings, slower evenings and spaces that feel unmistakably yours. Explore the first edit.</p>
        </section>
        <ShopCatalogue products={products} />
      </main>
    </SiteShell>
  );
}
