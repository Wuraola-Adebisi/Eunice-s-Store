"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import TrackResult, { type TrackData } from "./track/TrackResult";

export default function TrackOrderForm({ defaultNumber = "", whatsapp = "" }: { defaultNumber?: string; whatsapp?: string }) {
  const [result, setResult] = useState<TrackData | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setResult(null); setBusy(true);
    const form = new FormData(event.currentTarget);
    const query = new URLSearchParams({ number: String(form.get("number")), email: String(form.get("email")) });
    try {
      const response = await fetch(`/api/orders/lookup?${query}`, { cache: "no-store" });
      const body = await response.json();
      if (response.ok) setResult(body); else setError(body.error ?? "We could not find an order with those details.");
    } catch {
      setError("We could not reach the store. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="checkout-form" onSubmit={submit}>
        <div className="checkout-fields">
          <label>Order number<input name="number" placeholder="ES-ABC123" defaultValue={defaultNumber} autoCapitalize="characters" required /></label>
          <label>Email on the order<input name="email" type="email" autoComplete="email" autoFocus={Boolean(defaultNumber)} required /></label>
        </div>
        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="button-primary checkout-submit" disabled={busy}>{busy ? "Looking..." : "Find my order"}</button>
      </form>
      {result && <TrackResult data={result} whatsapp={whatsapp} />}
    </>
  );
}
