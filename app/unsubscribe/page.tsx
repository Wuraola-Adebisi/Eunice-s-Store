import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import { unsubscribe } from "../lib/carts";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Stop reminders", robots: { index: false, follow: false } };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const done = token ? await unsubscribe(token).catch(() => false) : false;
  return (
    <SiteShell>
      <main className="page-main">
        <section className="page-hero">
          <h1>{done ? "No more reminders" : "We could not find that link"}</h1>
          <p>{done ? "We will not send you cart reminders again. Your orders and receipts still reach you as normal." : "The link may be old. Reply to any of our emails and we will stop them for you."}</p>
          <Link className="button-primary" href="/">Back to the store</Link>
        </section>
      </main>
    </SiteShell>
  );
}
