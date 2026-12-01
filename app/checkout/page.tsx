import SiteShell from "../components/SiteShell";
import CheckoutForm from "../components/CheckoutForm";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">Almost yours</span>
          <h1>Checkout.</h1>
          <p>Your details are used to prepare your order and delivery.</p>
        </section>
        <CheckoutForm />
      </main>
    </SiteShell>
  );
}
