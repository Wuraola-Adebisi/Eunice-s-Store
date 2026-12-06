"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function DeliverForm() {
  const [state, setState] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/deliver", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number: form.get("number"), code: form.get("code") }) });
    const result = await response.json().catch(() => ({}));
    setBusy(false);
    if (response.ok) { setState({ ok: true, text: `Delivery confirmed. Hand the order to ${result.customer}.` }); (event.target as HTMLFormElement).reset(); }
    else setState({ ok: false, text: (result.error || "Could not confirm.") + (typeof result.attemptsLeft === "number" ? ` ${result.attemptsLeft} tries left.` : "") });
  }

  return (
    <form className="checkout-form deliver-form" onSubmit={submit}>
      <div className="checkout-fields">
        <label className="field-wide">Order number<input name="number" placeholder="ES-ABC123" required autoCapitalize="characters" /></label>
        <label className="field-wide">4-digit code<input name="code" inputMode="numeric" pattern="\d{4}" maxLength={4} required autoComplete="off" /></label>
      </div>
      {state && <p className={state.ok ? "deliver-ok" : "checkout-error"} role="status">{state.text}</p>}
      <button className="button-primary checkout-submit" disabled={busy}>{busy ? "Checking…" : "Confirm delivery"}</button>
    </form>
  );
}
