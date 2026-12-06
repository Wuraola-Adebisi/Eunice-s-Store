import SiteShell from "../../components/SiteShell";
import CheckoutConfirmation from "../../components/CheckoutConfirmation";

export const metadata = { title: "Payment confirmation", robots: { index: false, follow: false } };

export default async function CheckoutConfirmationPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <h1>Checking your payment</h1>
          <p>We’re confirming the payment directly with our payment provider.</p>
        </section>
        <CheckoutConfirmation orderId={order || ""} />
      </main>
    </SiteShell>
  );
}
