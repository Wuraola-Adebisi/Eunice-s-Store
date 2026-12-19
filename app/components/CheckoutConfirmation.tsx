"use client";

import ReferralShare from "./ReferralShare";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./useCart";
import { pixelEvent, pixelValue } from "../lib/pixel";
import { gaEvent, naira, variantOf } from "../lib/analytics";

/** The GA4 purchase, sent once per order even if the page is reloaded. */
function sendPurchase(order: ReceiptData) {
  const key = `ga-purchase-${order.orderNumber}`;
  try { if (sessionStorage.getItem(key) || localStorage.getItem(key)) return; localStorage.setItem(key, "1"); } catch { /* storage blocked */ }
  gaEvent("purchase", {
    transaction_id: order.orderNumber, currency: "NGN", value: naira(order.totalKobo), shipping: naira(order.deliveryFeeKobo),
    coupon: order.discountCode ?? undefined,
    items: order.items.map((item) => ({ item_id: item.productId, item_name: item.name, quantity: item.quantity, price: item.quantity ? naira(item.totalKobo / item.quantity) : 0, item_variant: variantOf(item.options) })),
  });
}
import Receipt, { type ReceiptData } from "./checkout/Receipt";

export default function CheckoutConfirmation({ orderId }: { orderId: string }) {
  const [status, setStatus] = useState<"checking" | "paid" | "pending" | "error">("checking");
  const [paid, setPaid] = useState<ReceiptData | null>(null);
  const [message, setMessage] = useState("Please keep this page open while we confirm your payment.");
  const { clearCart } = useCart();
  const clearCartRef = useRef(clearCart);
  clearCartRef.current = clearCart;

  useEffect(() => {
    let active = true;
    let attempts = 0;
    async function check() {
      if (!orderId) {
        setStatus("error");
        setMessage("We could not find your order reference. If you were charged, contact us and we will help.");
        return;
      }
      try {
        const response = await fetch(`/api/payments/verify?order=${encodeURIComponent(orderId)}`, { cache: "no-store" });
        const result = await response.json();
        if (!active) return;
        if (response.ok && result.status === "paid") {
          setPaid(result as ReceiptData);
          pixelEvent("Purchase", { value: pixelValue(result.totalKobo ?? 0), currency: "NGN", order_id: result.orderNumber }, orderId);
          sendPurchase(result as ReceiptData);
          setStatus("paid");
          clearCartRef.current();
        } else if (response.status === 409 && attempts < 8) {
          attempts += 1;
          setStatus("pending");
          setMessage(result.message || "Payment is not confirmed yet.");
          window.setTimeout(check, 4000);
        } else {
          setStatus("error");
          setMessage(result.error || result.message || "We could not confirm this payment. If you were charged, contact us.");
        }
      } catch {
        if (!active) return;
        setStatus("error");
        setMessage("We could not reach the payment check. If you were charged, contact us before trying again.");
      }
    }
    check();
    return () => { active = false; };
  }, [orderId]);

  if (status === "paid" && paid) return <><Receipt data={paid} />{paid.referral && <div className="refer-wrap"><ReferralShare offer={paid.referral} heading="Know someone who would love this?" /></div>}</>;

  const title = status === "checking" ? "Checking your payment" : status === "pending" ? "Still confirming" : "Not confirmed yet";
  return (
    <section className="checkout-result" aria-live="polite">
      <h1>{title}</h1>
      <p>{message}</p>
      {status === "error" && <div className="actions"><Link className="button-secondary" href="/contact">Contact us</Link></div>}
    </section>
  );
}
