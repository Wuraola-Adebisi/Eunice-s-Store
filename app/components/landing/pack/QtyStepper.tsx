"use client";

import { Minus, Plus } from "lucide-react";

const MAX = 10;

/** The usual quantity control: minus, the number, plus. `compact` drops the "Quantity" heading so it can sit beside the add button. */
export default function QtyStepper({ qty, onChange, max = MAX, compact = false }: { qty: number; onChange: (next: number) => void; max?: number; compact?: boolean }) {
  const group = (
      <div className="qty" role="group" aria-label={compact ? "Quantity" : undefined} aria-labelledby={compact ? undefined : "qty-label"}>
        <button type="button" onClick={() => onChange(qty - 1)} disabled={qty <= 1} aria-label="One less"><Minus size={18} aria-hidden="true" /></button>
        <output aria-live="polite">{qty}</output>
        <button type="button" onClick={() => onChange(qty + 1)} disabled={qty >= Math.min(MAX, max)} aria-label="One more"><Plus size={18} aria-hidden="true" /></button>
      </div>
  );
  if (compact) return group;
  return (
    <div className="qty-row">
      <span id="qty-label">Quantity</span>
      {group}
    </div>
  );
}
