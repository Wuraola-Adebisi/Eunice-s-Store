"use client";

import { useState, type FormEvent } from "react";

/** Emails a past buyer their sharing code. The reply is the same whether or not the email is on file. */
export default function ReferLookup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return;
    setState("busy");
    await fetch("/api/refer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim() }) }).catch(() => null);
    setState("done");
  }
  if (state === "done") return <p className="refer-sent" role="status">If you have ordered with this email, your code is on its way. Check your inbox and spam folder.</p>;
  return (
    <form className="refer-form" onSubmit={submit}>
      <label htmlFor="refer-email">The email you ordered with</label>
      <div><input id="refer-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /><button type="submit" className="button-primary" disabled={state === "busy"}>{state === "busy" ? "Sending..." : "Email me my code"}</button></div>
    </form>
  );
}
