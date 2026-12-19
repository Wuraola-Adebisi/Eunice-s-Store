"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Days, hours, minutes and seconds left until the offer ends. Hides itself when time is up. */
export default function PromoCountdown({ endsAt }: { endsAt: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = new Date(endsAt).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [endsAt]);
  if (left === null || left <= 0) return null;
  const s = Math.floor(left / 1000);
  const parts: [number, string][] = [[Math.floor(s / 86400), "days"], [Math.floor(s / 3600) % 24, "hrs"], [Math.floor(s / 60) % 60, "mins"], [s % 60, "secs"]];
  return (
    <div className="promo-count" role="timer" aria-label="Time left on this offer">
      <span className="promo-count-label">Ends in</span>
      {parts.map(([n, label]) => <span key={label} className="promo-count-cell"><b>{pad(n)}</b><small>{label}</small></span>)}
    </div>
  );
}
