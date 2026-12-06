import { headers } from "next/headers";
import { isAdminRequest } from "../lib/admin-auth";
import { getAllProducts, getSettings } from "../lib/cms";
import { listOrders } from "../lib/orders";
import AdminPanel from "../components/AdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminRequest(await headers()))) {
    return <main className="admin-denied"><h1>Not allowed</h1><p>Sign in through Cloudflare Access with an approved email.</p></main>;
  }
  const [orders, products, settings] = await Promise.all([listOrders(), getAllProducts(), getSettings()]);
  return <AdminPanel orders={orders} products={products} settings={settings} />;
}
