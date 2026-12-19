import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "../components/SiteShell";
import ReferLookup from "../components/ReferLookup";
import { getReferralSettings, referralPromise } from "../lib/referrals";
import { getSettings } from "../lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { brand } = await getSettings();
  return { title: "Share and get rewarded", description: `Share ${brand.name} with friends. They save on their first order and you get a thank-you code for every friend who orders.`, alternates: { canonical: "/refer" } };
}

/** How sharing works, and a form that emails a past buyer their sharing code. */
export default async function ReferPage() {
  const settings = await getReferralSettings();
  if (!settings.enabled) notFound();
  const promise = referralPromise(settings);
  return (
    <SiteShell>
      <main>
        <section className="page-hero"><span className="eyebrow">For our customers</span><h1>Share what you love. Get thanked for it.</h1><p>Every buyer gets a personal code. Friends who use it get {promise.friend}. When their order is paid, you get {promise.reward}. There is no limit.</p></section>
        <section className="content-page refer-page">
          <ol className="refer-steps">
            <li><strong>Find your code</strong><span>It is on your order confirmation page. Lost it? Enter your email below and we send it to you.</span></li>
            <li><strong>Send it to friends</strong><span>On WhatsApp, on your status, anywhere. Your link saves the code for them.</span></li>
            <li><strong>Get your thank-you</strong><span>Once their order is paid, a code for {promise.reward} lands in your inbox. It lasts {settings.rewardDays} days.</span></li>
          </ol>
          <ReferLookup />
          <p className="refer-small">Friend codes work on a first order only, and not on your own orders. One code per order.</p>
        </section>
      </main>
    </SiteShell>
  );
}
