"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./useCart";
import { pixelEvent, pixelValue } from "../lib/pixel";

type Paid = { orderNumber: string; deliveryCode: string; deliveryType: "home" | "park"; parkName: string | null; email: string; emailsOn?: boolean };

export default function CheckoutConfirmation({ orderId }: { orderId: string }) {
  const [status, setStatus] = useState<"checking" | "paid" | "pending" | "error">("checking");
  const [paid, setPaid] = useState<Paid | null>(null);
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
          setPaid(result);
          pixelEvent("Purchase", { value: pixelValue(result.totalKobo ?? 0), currency: "NGN", order_id: result.orderNumber }, orderId);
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

  if (status === "paid" && paid) {
    return (
      <section className="checkout-result is-paid">
        <h2>Payment received. Thank you.</h2>
        <p>Order <strong>{paid.orderNumber}</strong>.{paid.emailsOn ? ` A confirmation is on its way to ${paid.email}.` : " Please save your order number and the code below."}</p>
        <div className="code-card" aria-label="Your delivery code">
          <span>Your delivery code</span>
          <strong>{paid.deliveryCode}</strong>
          <p>Say this code to the {paid.deliveryType === "park" ? "park agent" : "rider"} when your order arrives. They only hand it over if it matches.</p>
        </div>
        <p>{paid.deliveryType === "park" ? `Pickup: ${(paid.parkName ?? "").replace(/[.\s]+$/, "")}.` : "Your order will be delivered to your address."}{paid.emailsOn ? " We are emailing the code to you too." : ""}</p>
        <div className="actions"><Link className="button-primary" href="/">Keep browsing</Link></div>
      </section>
    );
  }

  return (
    <section className="checkout-result">
      <h2>{status === "checking" ? "Just checking." : status === "pending" ? "Still confirming." : "Not confirmed yet."}</h2>
      <p>{message}</p>
      {status === "error" && <div className="actions"><Link className="button-secondary" href="/contact">Contact us</Link></div>}
    </section>
  );
}
