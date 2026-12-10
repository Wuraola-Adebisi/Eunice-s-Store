// Colour presets for product pages. Each one is four colours; everything else is worked out from them.
// Client-safe: the admin uses the list for its picker.

export type Palette = { id: string; name: string; brand: string; deep: string; accent: string; soft: string };

export const DEFAULT_PALETTE: Palette = { id: "default", name: "Blue and lime", brand: "#1749b8", deep: "#0b2868", accent: "#e3f56b", soft: "#f3f7d4" };

export const PALETTES: Palette[] = [
  DEFAULT_PALETTE,
  { id: "wine-sky", name: "Wine and sky", brand: "#930400", deep: "#430200", accent: "#95baeb", soft: "#fff7e6" },
  { id: "crimson-bounty", name: "Crimson and bounty", brand: "#8b0f05", deep: "#560d07", accent: "#7b9cbd", soft: "#fdf7eb" },
  { id: "noir-cotton", name: "Noir and cotton", brand: "#810100", deep: "#1b1717", accent: "#edebdd", soft: "#edebdd" },
  { id: "copper-orchard", name: "Copper orchard", brand: "#842000", deep: "#240500", accent: "#d18341", soft: "#f7d2a3" },
  { id: "tangerine-palm", name: "Tangerine and palm", brand: "#d12a08", deep: "#2d3118", accent: "#899260", soft: "#e4e8d1" },
  { id: "cherry-cola", name: "Cherry cola", brand: "#9a0002", deep: "#460007", accent: "#f2c4bc", soft: "#efe6de" },
  { id: "black-cherry", name: "Black cherry", brand: "#640011", deep: "#460007", accent: "#f5f3ce", soft: "#f5f3ce" },
  { id: "olive-leaf", name: "Olive leaf", brand: "#5b5e28", deep: "#2a2c10", accent: "#f5f3ce", soft: "#f5f3ce" },
];

export const paletteOf = (id?: string): Palette => PALETTES.find((palette) => palette.id === id) ?? DEFAULT_PALETTE;

type Rgb = [number, number, number];
const toRgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const toHex = (rgb: Rgb) => `#${rgb.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
/** `amount` of the second colour mixed into the first. */
export const mix = (a: string, b: string, amount: number) => { const [x, y] = [toRgb(a), toRgb(b)]; return toHex(x.map((n, i) => n + (y[i] - n) * amount) as Rgb); };

const channel = (n: number) => { const c = n / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const luminance = (hex: string) => { const [r, g, b] = toRgb(hex); return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b); };
export const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

/** The CSS variables a product page sets on its wrapper. Nothing is returned for the standard palette. */
export function paletteVars(id?: string): Record<string, string> | undefined {
  const palette = paletteOf(id);
  if (palette.id === DEFAULT_PALETTE.id) return undefined;
  const { brand, deep, accent, soft } = palette;
  const rgb = (hex: string) => toRgb(hex).join(", ");
  return {
    "--brand": brand, "--brand-deep": deep, "--ink": deep, "--neon": accent,
    "--neon-ink": contrast(accent, deep) >= 7 ? deep : "#101828",
    "--soft": mix(soft, "#ffffff", 0.55), "--soft-2": mix(soft, "#ffffff", 0.25),
    "--body": mix(deep, "#ffffff", 0.2), "--muted": mix(deep, "#ffffff", 0.3),
    "--tint": mix(brand, "#ffffff", 0.93), "--tint-line": mix(brand, "#ffffff", 0.8), "--on-brand": mix(brand, "#ffffff", 0.93),
    "--line": `rgba(${rgb(brand)}, .16)`, "--brand-rgb": rgb(brand), "--ink-rgb": rgb(deep),
  };
}
