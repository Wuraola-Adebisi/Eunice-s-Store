"use client";

import { useState } from "react";
import type { FormEvent } from "react";

/** Order number and email in, review link out. For buyers who arrive from a packaging card or the QR code. */
export default function ReviewLookup() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true); setError("");
    const response = await fetch("/api/reviews/find", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number: data.get("number"), email: data.get("email") }) });
    const result = await response.json().catch(() => ({}));
    if (response.ok && result.token) { window.location.href = `/review?token=${result.token}`; return; }
    setError(result.error ?? "Something went wrong. Please try again."); setBusy(false);
  }
  return (
    <form className="review-lookup" onSubmit={submit}>
      <label>Order number<input name="number" required placeholder="ES-4K7QM2" autoCapitalize="characters" autoComplete="off" /></label>
      <label>Email on the order<input name="email" type="email" required autoComplete="email" /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button-primary" type="submit" disabled={busy}>{busy ? "Checking" : "Continue"}</button>
    </form>
  );
}
