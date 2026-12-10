"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { cleanCurrencies, formatMoney, type CurrencyOption } from "../lib/currency";
import { useStoreData } from "./StoreData";

type Value = { current: CurrencyOption; options: CurrencyOption[]; setCode: (code: string) => void; format: (kobo: number) => string; formatText: (text: string) => string };

const fallback: CurrencyOption = { code: "NGN", name: "Nigerian naira", nairaPerUnit: 1 };
const Ctx = createContext<Value>({ current: fallback, options: [fallback], setCode: () => {}, format: (k) => formatMoney(k, fallback), formatText: (t) => t });
const KEY = "eunices-currency";

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const { settings } = useStoreData();
  const options = useMemo(() => cleanCurrencies(settings.currencies), [settings.currencies]);
  const [code, setCodeState] = useState("NGN");

  useEffect(() => {
    try { const saved = localStorage.getItem(KEY); if (saved) setCodeState(saved); } catch { /* storage can be blocked */ }
  }, []);

  const setCode = useCallback((next: string) => {
    setCodeState(next);
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  }, []);

  const value = useMemo<Value>(() => {
    const current = options.find((o) => o.code === code) ?? options[0];
    const format = (kobo: number) => formatMoney(kobo, current);
    // Turns every naira amount inside a sentence, such as "save ₦5,000", into the chosen currency.
    const formatText = (text: string) => current.code === "NGN" ? text : text.replace(/₦\s?[\d,]+(?:\.\d+)?/g, (m) => format(Math.round(Number(m.replace(/[^\d.]/g, "")) * 100)));
    return { current, options, setCode, format, formatText };
  }, [options, code, setCode]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCurrency = () => useContext(Ctx);
