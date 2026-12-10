"use client";

import { ChevronDown } from "lucide-react";
import { currencyLabel, currencySymbol } from "../lib/currency";
import { useCurrency } from "./CurrencyProvider";

/** A plain select, labelled like "Nigeria | NGN ₦". "pill" is the compact header version, "list" the labelled footer and menu version. */
export default function CurrencySwitch({ variant = "pill" }: { variant?: "pill" | "list" }) {
  const { current, options, setCode } = useCurrency();
  if (options.length < 2) return null;
  const compact = variant === "pill";
  const select = (
    <span className={compact ? "cur-select is-compact" : "cur-select"}>
      {compact && <span aria-hidden="true">{current.code} {currencySymbol(current.code)}</span>}
      <select value={current.code} onChange={(e) => setCode(e.target.value)} aria-label="Country and currency">
        {options.map((o) => <option key={o.code} value={o.code}>{currencyLabel(o)}</option>)}
      </select>
      <ChevronDown size={16} aria-hidden="true" />
    </span>
  );
  if (compact) return <div className="cur-switch">{select}</div>;
  return <div className="cur-field"><span>Country/region</span>{select}</div>;
}
