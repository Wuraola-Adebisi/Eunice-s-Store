import { useState } from "react";
import type { AppliedDiscount } from "../../lib/pricing";

type CartPayload = { productId: string; quantity: number; options?: Record<string, string> }[];

/** Checks a discount code with the server and keeps the applied result. */
export function useDiscount(cart: CartPayload) {
  const [applied, setApplied] = useState<AppliedDiscount | null>(null);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  async function apply(raw: string) {
    const code = raw.trim();
    if (!code) return;
    setMessage("Checking...");
    const response = await fetch("/api/discount/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, items: cart }) });
    const result = await response.json().catch(() => ({ ok: false, message: "Could not check that code." }));
    if (result.ok) { setApplied(result.discount); setText(result.discount.code); setMessage(""); } else { setApplied(null); setMessage(result.message || "That code is not valid."); }
  }

  function clear() { setApplied(null); setText(""); }

  return { applied, text, setText, message, apply, clear };
}
