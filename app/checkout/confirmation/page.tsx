import SiteShell from "../../components/SiteShell";
import CheckoutConfirmation from "../../components/CheckoutConfirmation";

export const metadata = { title: "Payment confirmation" };

export default async function CheckoutConfirmationPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  const { reference } = await searchParams;
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">One moment</span>
          <h1>Checking your payment.</h1>
          <p>We’re confirming the payment directly with our payment provider.</p>
        </section>
        <CheckoutConfirmation reference={reference || ""} />
      </main>
    </SiteShell>
  );
}
