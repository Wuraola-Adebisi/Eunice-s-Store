"use client";

import { gaEvent } from "../lib/analytics";
import { useState } from "react";

type Props = { source?: "footer" | "restock" | "popup"; tag?: string; button?: string; placeholder?: string; done?: string; onDone?: () => void };

/** Email sign-up. The footer uses it for the newsletter, sold-out products for a back-in-stock alert. */
export default function NewsletterForm({ source = "footer", tag, button = "Subscribe", placeholder = "Your email address", done = "You are on the list. Watch your inbox for new arrivals and offers.", onDone }: Props) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const id = `signup-${source}-${tag ?? "list"}`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setMessage("Enter a valid email address.");
    setState("busy");
    setMessage("");
    const website = String(new FormData(event.currentTarget).get("website") ?? "");
    const response = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim(), source, tag, website }) }).catch(() => null);
    const result = response ? await response.json().catch(() => ({})) : {};
    if (response?.ok) {
      setState("done"); setMessage(done);
      gaEvent(source === "restock" ? "restock_alert" : "sign_up", { method: "email", source });
      // The sign-up pop-up stays away for good once someone has joined.
      if (source !== "restock") try { window.localStorage.setItem("stall-subscribed", "1"); } catch { /* storage blocked */ }
      onDone?.();
      return;
    }
    setState("idle");
    setMessage(result.error || "That did not go through. Please try again.");
  }

  if (state === "done") return <p className="newsletter-message is-done" role="status">{message}</p>;
  return (
    <form className="newsletter" onSubmit={handleSubmit} noValidate>
      <label className="visually-hidden" htmlFor={id}>Email address</label>
      <input id={id} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={placeholder} autoComplete="email" required />
      <input className="visually-hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="button-primary" disabled={state === "busy"}>{state === "busy" ? "Adding…" : button}</button>
      {message && <p className="newsletter-message" role="status">{message}</p>}
    </form>
  );
}
