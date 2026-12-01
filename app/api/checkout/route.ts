import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { products } from "../../lib/products";
import { isStoreBackendConfigured, storeDb } from "../../lib/server-store";

export const runtime = "nodejs";

type CheckoutBody = {
  customer?: { name?: string; email?: string; phone?: string };
  delivery?: { address?: string; city?: string; state?: string; postcode?: string; notes?: string };
  items?: { productId?: string; quantity?: number }[];
};

const clean = (value: unknown, max = 240) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  if (process.env.STORE_CHECKOUT_ENABLED !== "true") {
    return NextResponse.json({ error: "Online checkout is not open yet. Your cart is safe; please check back soon." }, { status: 503 });
  }
  if (!process.env.PAYSTACK_SECRET_KEY || !isStoreBackendConfigured()) {
    return NextResponse.json({ error: "Checkout setup is incomplete. Please try again later." }, { status: 503 });
  }

  const deliveryFee = Number(process.env.STORE_DELIVERY_FEE_KOBO);
  if (!Number.isSafeInteger(deliveryFee) || deliveryFee < 0) {
    return NextResponse.json({ error: "Delivery pricing has not been configured yet." }, { status: 503 });
  }

  let body: CheckoutBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please check the checkout details and try again." }, { status: 400 });
  }

  const name = clean(body.customer?.name, 120);
  const email = clean(body.customer?.email, 254).toLowerCase();
  const phone = clean(body.customer?.phone, 40);
  const address = clean(body.delivery?.address, 500);
  const city = clean(body.delivery?.city, 120);
  const state = clean(body.delivery?.state, 120);
  const postcode = clean(body.delivery?.postcode, 24);
  const notes = clean(body.delivery?.notes, 500);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !address || !city || !state) {
    return NextResponse.json({ error: "Complete your name, email, phone number and delivery address." }, { status: 400 });
  }
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 20 || body.items.some((line) => !line || typeof line.productId !== "string")) {
    return NextResponse.json({ error: "Your cart is empty or contains too many items." }, { status: 400 });
  }

  const orderItems = [];
  for (const line of body.items) {
    const product = products.find((item) => item.id === line.productId);
    const quantity = Number(line.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || product.availability === "outOfStock" || product.availability === "comingSoon") {
      return NextResponse.json({ error: "One or more items in your cart are unavailable. Please review your cart." }, { status: 400 });
    }
    orderItems.push({
      productId: product.id,
      name: product.name,
      unitPriceKobo: product.priceKobo,
      quantity,
      lineTotalKobo: product.priceKobo * quantity,
    });
  }

  const subtotal = orderItems.reduce((sum, item) => sum + item.lineTotalKobo, 0);
  const total = subtotal + deliveryFee;
  if (!Number.isSafeInteger(total) || total <= 0) {
    return NextResponse.json({ error: "We could not calculate this order. Please contact the store." }, { status: 400 });
  }

  const reference = `eunice_${randomUUID().replaceAll("-", "")}`;
  const orderNumber = `ES-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000").replace(/\/$/, "");
  const callbackUrl = `${siteUrl.startsWith("http") ? siteUrl : `https://${siteUrl}`}/checkout/confirmation`;

  try {
    await storeDb("store_orders", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        order_number: orderNumber,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        delivery_address: address,
        delivery_city: city,
        delivery_state: state,
        delivery_postcode: postcode || null,
        delivery_notes: notes || null,
        items: orderItems,
        subtotal_kobo: subtotal,
        delivery_fee_kobo: deliveryFee,
        discount_kobo: 0,
        total_kobo: total,
        payment_reference: reference,
        metadata: { source: "storefront" },
      }),
    });

    const paymentResponse = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, amount: total, currency: "NGN", reference, callback_url: callbackUrl, metadata: { order_number: orderNumber } }),
      cache: "no-store",
    });
    const payment = await paymentResponse.json();
    if (!paymentResponse.ok || !payment.status || !payment.data?.authorization_url) {
      await storeDb(`store_orders?payment_reference=eq.${encodeURIComponent(reference)}`, {
        method: "PATCH",
        body: JSON.stringify({ payment_status: "failed", updated_at: new Date().toISOString() }),
      });
      return NextResponse.json({ error: "We could not start your payment. No charge has been made. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ authorizationUrl: payment.data.authorization_url, reference, orderNumber });
  } catch {
    return NextResponse.json({ error: "Checkout is temporarily unavailable. Please try again later." }, { status: 503 });
  }
}
