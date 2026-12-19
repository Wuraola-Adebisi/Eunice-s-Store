import { headers } from "next/headers";
import { isAdminRequest } from "../lib/admin-auth";
import { getAdminProducts, getSettings } from "../lib/cms";
import { listOrders } from "../lib/orders";
import { listDiscounts } from "../lib/discounts";
import { listCarts } from "../lib/carts";
import { listReviews } from "../lib/reviews";
import { getAdminPages } from "../lib/pages";
import { getSiteContent } from "../lib/site-copy";
import AdminPanel from "../components/AdminPanel";
import { listNewsletters, listSubscribers } from "../lib/subscribers";
import { listBuyers, listSales } from "../lib/insights";
import { listJobs } from "../lib/email-automation";
import { listMovements } from "../lib/stock";
import { listVisits } from "../lib/visits";
import { getPromo } from "../lib/promo";
import { getReferralSettings, listReferrals } from "../lib/referrals";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminRequest(await headers()))) {
    return <main className="admin-denied"><h1>Not allowed</h1><p>Sign in through Cloudflare Access with an approved email.</p></main>;
  }
  const [orders, products, settings, discounts, carts, reviews, pages] = await Promise.all([listOrders(), getAdminProducts(), getSettings(), listDiscounts().catch(() => []), listCarts().catch(() => []), listReviews().catch(() => []), getAdminPages()]);
  const [site, promo, referralSettings, referrals] = await Promise.all([getSiteContent(), getPromo(), getReferralSettings(), listReferrals()]);
  const [subscribers, newsletters, sales, movements, visits, jobs, buyers] = await Promise.all([listSubscribers().catch(() => []), listNewsletters().catch(() => []), listSales().catch(() => []), listMovements().catch(() => []), listVisits().catch(() => []), listJobs().catch(() => []), listBuyers().catch(() => ({}))]);
  return <AdminPanel promo={promo} referralSettings={referralSettings} referrals={referrals} orders={orders} products={products} settings={settings} discounts={discounts} carts={carts} reviews={reviews} pages={pages} site={site} subscribers={subscribers} newsletters={newsletters} sales={sales} movements={movements} visits={visits} jobs={jobs} buyers={buyers} />;
}
