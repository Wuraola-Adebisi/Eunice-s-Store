import SiteShell from "../components/SiteShell";
import CartPageContent from "../components/CartPageContent";
import { getStoreProducts } from "../lib/store-content";

export const metadata = { title: "Your cart" };

export default function CartPage() {
  const products = getStoreProducts();

  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">Your selection</span>
          <h1>Your cart.</h1>
          <p>Review the pieces you’ve picked. Your cart stays with you as you browse.</p>
        </section>
        <CartPageContent products={products} offerCode="FIRST10" />
      </main>
    </SiteShell>
  );
}
