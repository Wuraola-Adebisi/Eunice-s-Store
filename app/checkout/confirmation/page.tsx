import SiteShell from "../../components/SiteShell";
import CheckoutConfirmation from "../../components/CheckoutConfirmation";

export const metadata = { title: "Payment confirmation", robots: { index: false, follow: false } };

export default async function CheckoutConfirmationPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <SiteShell>
      <main>
        <CheckoutConfirmation orderId={order || ""} />
      </main>
    </SiteShell>
  );
}
