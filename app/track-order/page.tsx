import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import TrackOrderForm from "../components/TrackOrderForm";
import { getSettings } from "../lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const { brand } = await getSettings();
  return { title: "Track your order", description: `Check the status of your ${brand.name} order.`, robots: { index: false, follow: true } };
}

export default async function TrackOrderPage({ searchParams }: { searchParams: Promise<{ number?: string }> }) {
  const { number } = await searchParams;
  const settings = await getSettings();
  return (
    <SiteShell>
      <main>
        <section className="page-hero"><h1>Track your order</h1><p>Enter your order number and the email you used at checkout.</p></section>
        <section className="content-page"><TrackOrderForm defaultNumber={(number ?? "").slice(0, 20)} whatsapp={settings.whatsappNumber.replace(/\D/g, "")} /></section>
      </main>
    </SiteShell>
  );
}
