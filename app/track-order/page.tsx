import SiteShell from "../components/SiteShell";
import TrackOrderForm from "../components/TrackOrderForm";

export const metadata = { title: "Track your order", description: "Check the status of your Eunice's Store order.", robots: { index: false, follow: true } };

export default function TrackOrderPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero"><h1>Track your order</h1><p>Enter your order number and the email you used at checkout.</p></section>
        <section className="content-page"><TrackOrderForm /></section>
      </main>
    </SiteShell>
  );
}
