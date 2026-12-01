"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./useCart";

export default function CheckoutConfirmation({ reference }: { reference: string }) {
  const [status, setStatus] = useState<"checking" | "paid" | "pending" | "error">("checking");
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("Please keep this page open while we confirm your payment.");
  const { clearCart } = useCart();
  const clearCartRef = useRef(clearCart);
  clearCartRef.current = clearCart;

  useEffect(() => {
    let active = true;
    if (!reference) {
      setStatus("error");
      setMessage("We could not find a payment reference. Please contact the store before trying to pay again.");
      return;
    }
    fetch(`/api/payments/verify?reference=${encodeURIComponent(reference)}`, { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!active) return;
        if (response.ok && result.status === "paid") {
          setOrderNumber(result.orderNumber || "");
          setStatus("paid");
          setMessage("Your payment is confirmed. Your order is now recorded.");
          clearCartRef.current();
        } else if (response.status === 409) {
          setStatus("pending");
          setMessage(result.message || "Payment is not confirmed yet. Please wait before retrying.");
        } else {
          setStatus("error");
          setMessage(result.error || "We could not confirm this payment. Please contact the store.");
        }
      })
      .catch(() => {
        if (!active) return;
        setStatus("error");
        setMessage("We could not reach the payment verification service. Please contact the store before trying again.");
      });
    return () => { active = false; };
  }, [reference]);

  return (
    <section className="checkout-result">
      <span className="eyebrow">{status === "paid" ? "Payment received" : status === "checking" ? "Verifying" : "Payment status"}</span>
      <h2>{status === "paid" ? "It’s yours." : status === "checking" ? "Just checking." : "Not confirmed yet."}</h2>
      <p role="status">{message}</p>
      {orderNumber && <p className="checkout-order-number">Order reference <strong>{orderNumber}</strong></p>}
      <div className="actions"><Link className="button-primary" href="/shop">Back to the collection</Link></div>
    </section>
  );
}
