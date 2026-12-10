"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCurrency } from "./CurrencyProvider";

/** The pill in the header. "variant" list shows plain buttons for the mobile menu and footer. */
export default function CurrencySwitch({ variant = "pill" }: { variant?: "pill" | "list" }) {
  const { current, options, setCode } = useCurrency();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  if (options.length < 2) return null;

  if (variant === "list") {
    return <div className="cur-list" role="group" aria-label="Currency">{options.map((o) => <button key={o.code} type="button" aria-pressed={o.code === current.code} className={o.code === current.code ? "is-on" : undefined} onClick={() => setCode(o.code)}>{o.code}</button>)}</div>;
  }

  return (
    <div className="cur-switch" ref={box}>
      <button type="button" className="cur-pill" aria-haspopup="listbox" aria-expanded={open} aria-label={`Currency: ${current.name}. Change currency`} onClick={() => setOpen((v) => !v)}>
        <Globe size={16} aria-hidden="true" /><span>{current.code}</span><ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <div className="cur-menu" role="listbox" aria-label="Choose currency">
          {options.map((o) => (
            <button key={o.code} type="button" role="option" aria-selected={o.code === current.code} onClick={() => { setCode(o.code); setOpen(false); }}>
              <span><strong>{o.code}</strong> {o.name}</span>{o.code === current.code && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
          <p>Shown for reference. You always pay in naira, at the rate on the checkout page.</p>
        </div>
      )}
    </div>
  );
}
