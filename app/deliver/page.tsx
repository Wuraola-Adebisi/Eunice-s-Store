import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import DeliverForm from "../components/DeliverForm";

export const metadata: Metadata = { title: "Confirm a delivery", robots: { index: false } };

export default function DeliverPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero"><h1>Confirm delivery</h1><p>For riders and park agents. Ask the buyer for their order number and 4-digit code.</p></section>
        <section className="content-page"><DeliverForm /></section>
      </main>
    </SiteShell>
  );
}
