import CheckoutShell from "../components/CheckoutShell";
import CheckoutForm from "../components/CheckoutForm";

export const metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default function CheckoutPage() {
  return (
    <CheckoutShell>
      <main>
        <h1 className="checkout-title">Checkout</h1>
        <CheckoutForm />
      </main>
    </CheckoutShell>
  );
}
