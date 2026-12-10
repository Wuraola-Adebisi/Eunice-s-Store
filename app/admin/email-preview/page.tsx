import { headers } from "next/headers";
import { isAdminRequest } from "../../lib/admin-auth";
import { getAllProducts, getSettings } from "../../lib/cms";
import { renderCartEmail, renderOrderEmail, type EmailKind } from "../../lib/emails";
import { priceCart } from "../../lib/pricing";
import { getSiteUrl } from "../../lib/site";
import type { Order } from "../../lib/orders";

export const dynamic = "force-dynamic";

export default async function EmailPreview({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  if (!(await isAdminRequest(await headers()))) return <main className="admin-denied"><h1>Not allowed</h1></main>;
  const { kind } = await searchParams;
  const cartKind = kind === "reminder1" ? 1 : kind === "reminder2" ? 2 : 0;
  const k = (["confirmation", "shipped", "delivered"].includes(kind ?? "") ? kind : "confirmation") as EmailKind;
  const [products, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const p = products[0];
  const order: Order = {
    id: "preview", number: "ES-4K7QM2", status: k === "delivered" ? "delivered" : k === "shipped" ? "shipped" : "paid", createdAt: new Date().toISOString(), paidAt: new Date().toISOString(), shippedAt: null, deliveredAt: null,
    email: "buyer@example.com", name: "Ada Okafor", phone: "08000000000", deliveryType: "home", parkId: null, parkName: null, address: "12 Sample Street", city: "Ibadan", state: "Oyo", notes: null,
    items: [{ productId: p.id, name: p.name, image: p.image, options: {}, quantity: 3, freeUnits: 1, unitKobo: p.priceKobo, totalKobo: p.priceKobo * 2 }], gifts: [],
    subtotalKobo: p.priceKobo * 3, savingsKobo: p.priceKobo, discountCode: null, discountKobo: 0, deliveryFeeKobo: 0, totalKobo: p.priceKobo * 2, bachsCheckoutId: null, deliveryCode: "4271", codeAttempts: 0, adminNote: null,
  };
  const site = getSiteUrl().toString();
  const { html, subject } = cartKind
    ? renderCartEmail({ cart: { id: "preview", email: "buyer@example.com", name: "Ada Okafor", items: [], totalKobo: p.priceKobo * 2, token: "0".repeat(36), status: "open", remindersSent: 0, lastReminderAt: null, createdAt: "", updatedAt: "" }, priced: priceCart([{ product: p, quantity: 2, options: {} }], settings, { type: "home" }), settings, siteUrl: site, number: cartKind as 1 | 2, code: cartKind === 2 ? settings.abandonedCarts.recoveryCode || "WELCOME10" : undefined })
    : renderOrderEmail(k, order, settings, site);
  return (
    <main className="admin-email">
      <p><a href="/admin">Back</a> · {(["confirmation", "shipped", "delivered", "reminder1", "reminder2"] as const).map((x) => <a key={x} href={`?kind=${x}`}>{x} </a>)}</p>
      <p><strong>Subject:</strong> {subject}</p>
      <iframe title="Email preview" srcDoc={html} style={{ width: "100%", height: 1100, border: "1px solid #ddd" }} />
    </main>
  );
}
