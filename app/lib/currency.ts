export type CurrencyOption = {
  code: string;
  /** Shown in the switcher, for example US dollar. */
  name: string;
  /** How many naira one unit of this currency is worth. NGN is always 1. */
  nairaPerUnit: number;
};

/** A rate of 0 means the currency is shown only while a live rate is available. */
export const defaultCurrencies: CurrencyOption[] = [
  { code: "NGN", name: "Nigerian naira", nairaPerUnit: 1 },
  { code: "GHS", name: "Ghanaian cedi", nairaPerUnit: 0 },
  { code: "KES", name: "Kenyan shilling", nairaPerUnit: 0 },
  { code: "ZAR", name: "South African rand", nairaPerUnit: 0 },
  { code: "USD", name: "US dollar", nairaPerUnit: 1500 },
  { code: "GBP", name: "British pound", nairaPerUnit: 1900 },
  { code: "EUR", name: "Euro", nairaPerUnit: 1650 },
  { code: "CAD", name: "Canadian dollar", nairaPerUnit: 0 },
];

const COUNTRIES: Record<string, string> = { NGN: "Nigeria", GHS: "Ghana", KES: "Kenya", ZAR: "South Africa", USD: "United States", GBP: "United Kingdom", EUR: "Europe", CAD: "Canada", AED: "United Arab Emirates" };

export function currencySymbol(code: string): string {
  try {
    const symbol = new Intl.NumberFormat("en", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).formatToParts(0).find((p) => p.type === "currency")?.value ?? "";
    return symbol === code ? "" : symbol;
  } catch { return ""; }
}

/** The text in the switcher list, for example "Nigeria | NGN ₦". */
export function currencyLabel(option: CurrencyOption): string {
  const symbol = currencySymbol(option.code);
  return `${COUNTRIES[option.code] ?? option.name} | ${option.code}${symbol ? ` ${symbol}` : ""}`;
}

/** Swaps in live rates where there are any. Entries with no usable rate are dropped. */
export function withLiveRates(list: CurrencyOption[], live: Record<string, number>): CurrencyOption[] {
  return list.map((c) => ({ ...c, nairaPerUnit: live[c.code] > 0 ? live[c.code] : c.nairaPerUnit })).filter((c) => c.code === "NGN" || c.nairaPerUnit > 0);
}

const LOCALES: Record<string, string> = { NGN: "en-NG", USD: "en-US", GBP: "en-GB", EUR: "en-IE", CAD: "en-CA", GHS: "en-GH", ZAR: "en-ZA", KES: "en-KE", AED: "en-AE" };

/** Formats an amount held in kobo as the chosen currency. NGN is exact; others are an estimate from the store's rate. */
export function formatMoney(kobo: number, option: CurrencyOption): string {
  const naira = kobo / 100;
  const isNaira = option.code === "NGN";
  const value = isNaira ? naira : naira / (option.nairaPerUnit > 0 ? option.nairaPerUnit : 1);
  try {
    return new Intl.NumberFormat(LOCALES[option.code] ?? "en", { style: "currency", currency: option.code, minimumFractionDigits: isNaira ? 0 : value >= 100 ? 0 : 2, maximumFractionDigits: isNaira ? 0 : value >= 100 ? 0 : 2 }).format(value);
  } catch {
    return `${option.code} ${value.toFixed(2)}`;
  }
}

/** Keeps NGN first and drops entries with a bad code or rate. */
export function cleanCurrencies(list: CurrencyOption[] | undefined): CurrencyOption[] {
  const seen = new Set<string>(["NGN"]);
  const rest = (list ?? defaultCurrencies).filter((c) => c && /^[A-Z]{3}$/.test(c.code) && c.nairaPerUnit >= 0 && !seen.has(c.code) && seen.add(c.code));
  return [{ code: "NGN", name: "Nigerian naira", nairaPerUnit: 1 }, ...rest];
}
