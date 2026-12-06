import SiteShell from "../components/SiteShell";
import CheckoutForm from "../components/CheckoutForm";

export const metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default function CheckoutPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <h1>Checkout</h1>
          <p>Your details are used to prepare your order and delivery.</p>
        </section>
        <CheckoutForm />
      </main>
    </SiteShell>
  );
}
