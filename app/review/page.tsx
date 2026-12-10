import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import ReviewForm from "../components/review/ReviewForm";
import ReviewLookup from "../components/review/ReviewLookup";
import { getSettings } from "../lib/cms";
import { reviewableOrder } from "../lib/reviews";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Review your order", robots: { index: false, follow: false } };

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ token?: string; rating?: string }> }) {
  const { token = "", rating } = await searchParams;
  const [found, settings] = await Promise.all([token ? reviewableOrder(token).catch(() => null) : null, getSettings()]);
  const start = Math.min(5, Math.max(0, Number(rating) || 0));
  return (
    <SiteShell>
      <main className="page-main review-page">
        <section className="page-hero">
          {!token && <><h1>Review your order</h1><p>Enter your order number and the email you used at checkout.</p><ReviewLookup /></>}
          {token && !found && <><h1>We could not open that link</h1><p>The link may be old, or the order has not been delivered yet. You can also find your order here.</p><ReviewLookup /></>}
          {found && found.todo.length === 0 && <><h1>Thank you</h1><p>You have reviewed everything in this order. Your reviews show on the site once we have read them.</p><Link className="button-primary" href="/">Back to the store</Link></>}
          {found && found.todo.length > 0 && (
            <>
              <h1>How did it go, {found.order.name.split(" ")[0]}?</h1>
              <p>Be honest. Reviews are read by us before they go live, and a low rating is welcome too.</p>
              <div className="review-forms">
                {found.todo.map((item) => <ReviewForm key={item.productId} token={token} item={{ productId: item.productId, name: item.name, image: item.image, options: item.options }} defaultName={found.order.name.split(" ")[0]} startRating={start} thanksCode={settings.reviewRequests.thanksCode} />)}
              </div>
            </>
          )}
        </section>
      </main>
    </SiteShell>
  );
}
