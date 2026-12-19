"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

export const REF_KEY = "stall-ref";
const DAYS_30 = 30 * 86_400_000;

/** The friend code saved from a shared link, if it is less than 30 days old. */
export function savedRef(): string {
  try {
    const v = JSON.parse(localStorage.getItem(REF_KEY) ?? "null") as { code: string; at: number } | null;
    return v && Date.now() - v.at < DAYS_30 ? v.code : "";
  } catch { return ""; }
}

/** Saves the friend code from a shared link (?ref=CODE) for checkout, and says hello once. */
export default function RefCapture() {
  const path = usePathname();
  const [hello, setHello] = useState(false);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("ref")?.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 32);
    if (!code) return;
    try { localStorage.setItem(REF_KEY, JSON.stringify({ code, at: Date.now() })); } catch { /* storage blocked */ }
    setHello(true);
    const t = window.setTimeout(() => setHello(false), 9000);
    return () => window.clearTimeout(t);
  }, [path]);
  if (!hello) return null;
  return (
    <div className="ref-hello" role="status">
      <p><strong>A friend sent you here. Welcome.</strong> Their code is saved and comes off at checkout on your first order.</p>
      <button type="button" aria-label="Close" onClick={() => setHello(false)}><X size={18} /></button>
    </div>
  );
}
