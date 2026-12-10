"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type Result = { number: string; status: string; deliveryType: string; parkName: string | null; items: { name: string; quantity: number; options: Record<string, string> }[]; deliveryCode: string | null; totalKobo: number };
const labels: Record<string, string> = { paid: "Paid, being prepared", shipped: "On the way", delivered: "Delivered", cancelled: "Cancelled", refunded: "Refunded" };

export default function TrackOrderForm() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setResult(null);
    const form = new FormData(event.currentTarget);
    const query = new URLSearchParams({ number: String(form.get("number")), email: String(form.get("email")) });
    const response = await fetch(`/api/orders/lookup?${query}`, { cache: "no-store" });
    const body = await response.json();
    if (response.ok) setResult(body); else setError(body.error);
  }
  return (
    <>
      <form className="checkout-form" onSubmit={submit}>
        <div className="checkout-fields">
          <label>Order number<input name="number" placeholder="ES-ABC123" required /></label>
          <label>Email on the order<input name="email" type="email" required /></label>
        </div>
        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="button-primary checkout-submit">Find my order</button>
      </form>
      {result && (
        <div className="track-result">
          <h2>{labels[result.status] ?? result.status}</h2>
          <p>Order {result.number}. {result.deliveryType === "park" ? `Pickup at ${result.parkName}.` : "Home delivery."}</p>
          <ul>{result.items.map((item, i) => <li key={i}>{item.name} x {item.quantity}{Object.values(item.options).length ? ` (${Object.values(item.options).join(", ")})` : ""}</li>)}</ul>
          {result.deliveryCode && <div className="code-card"><span>Your delivery code</span><strong>{result.deliveryCode}</strong><p>Say it to the rider or park agent when your order arrives.</p></div>}
        </div>
      )}
    </>
  );
}
