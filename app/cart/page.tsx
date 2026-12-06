import SiteShell from "../components/SiteShell";
import CartPageContent from "../components/CartPageContent";

export const metadata = { title: "Your cart", robots: { index: false, follow: false } };

export default function CartPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <h1>Your cart.</h1>
          <p>Review the pieces you’ve picked. Your cart stays with you as you browse.</p>
        </section>
        <CartPageContent />
      </main>
    </SiteShell>
  );
}
