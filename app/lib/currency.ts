export type CurrencyOption = {
  code: string;
  /** Shown in the switcher, for example US dollar. */
  name: string;
  /** How many naira one unit of this currency is worth. NGN is always 1. */
  nairaPerUnit: number;
};

export const defaultCurrencies: CurrencyOption[] = [
  { code: "NGN", name: "Nigerian naira", nairaPerUnit: 1 },
  { code: "USD", name: "US dollar", nairaPerUnit: 1500 },
  { code: "GBP", name: "British pound", nairaPerUnit: 1900 },
  { code: "EUR", name: "Euro", nairaPerUnit: 1650 },
];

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
  const rest = (list ?? defaultCurrencies).filter((c) => c && /^[A-Z]{3}$/.test(c.code) && c.nairaPerUnit > 0 && !seen.has(c.code) && seen.add(c.code));
  return [{ code: "NGN", name: "Nigerian naira", nairaPerUnit: 1 }, ...rest];
}
