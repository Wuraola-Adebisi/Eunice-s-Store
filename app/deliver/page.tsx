import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import { notFound } from "next/navigation";
import DeliverForm from "../components/DeliverForm";
import { getSettings } from "../lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Confirm a delivery", robots: { index: false } };

export default async function DeliverPage() {
  // Off by default. Turn it on in the admin settings if riders should confirm deliveries on the website.
  if (!(await getSettings()).riderCodeEntryEnabled) notFound();
  return (
    <SiteShell>
      <main>
        <section className="page-hero"><h1>Confirm delivery</h1><p>For riders and park agents. Ask the buyer for their order number and 4-digit code.</p></section>
        <section className="content-page"><DeliverForm /></section>
      </main>
    </SiteShell>
  );
}
