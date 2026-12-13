import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import { unsubscribe } from "../lib/carts";
import { unsubscribeByToken } from "../lib/subscribers";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false, follow: false } };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string; list?: string }> }) {
  const { token, list } = await searchParams;
  if (list) {
    const left = await unsubscribeByToken(list).catch(() => false);
    return (
      <SiteShell>
        <main className="page-main">
          <section className="page-hero">
            <h1>{left ? "You are unsubscribed" : "We could not find that link"}</h1>
            <p>{left ? "You will not get our newsletters or alerts any more. Order receipts and delivery updates still reach you." : "The link may be old. Reply to any of our emails and we will take you off the list."}</p>
            <Link className="button-primary" href="/">Back to the store</Link>
          </section>
        </main>
      </SiteShell>
    );
  }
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
