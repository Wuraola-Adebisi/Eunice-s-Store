// Colour presets for product pages. Each one is four colours; everything else is worked out from them.
// Client-safe: the admin uses the list for its picker.

export type Palette = { id: string; name: string; brand: string; deep: string; accent: string; soft: string };

const DEFAULT_PALETTE: Palette = { id: "default", name: "Blue and lime", brand: "#1749b8", deep: "#0b2868", accent: "#e3f56b", soft: "#f3f7d4" };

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
  { id: "tomato-sunshine", name: "Tomato and sunshine", brand: "#d52518", deep: "#5c0f0a", accent: "#ffc926", soft: "#f3e8cc" },
  { id: "forest-kiwi", name: "Forest and kiwi", brand: "#18542a", deep: "#0c2e16", accent: "#9abc05", soft: "#f3e8cc" },
  { id: "plum-wasabi", name: "Plum and wasabi", brand: "#351e28", deep: "#1f1117", accent: "#e9f056", soft: "#d7efff" },
  { id: "cassis-topaze", name: "Cassis and topaze", brand: "#351e28", deep: "#1f1117", accent: "#ff5c34", soft: "#aeb8a0" },
  { id: "emerald-lime", name: "Emerald and lime", brand: "#084734", deep: "#042a1e", accent: "#cef17b", soft: "#cdedb3" },
  { id: "iris-june-bud", name: "Iris and June bud", brand: "#6b4fb5", deep: "#2e1f57", accent: "#bed35a", soft: "#fff2ec" },
  { id: "denim-pistachio", name: "Denim and pistachio", brand: "#2d6bab", deep: "#14365c", accent: "#b9c255", soft: "#e6f1fa" },
  { id: "grassland", name: "Grassland", brand: "#4c6a10", deep: "#223008", accent: "#c4cd23", soft: "#f0ede5" },
  { id: "cherry-sage", name: "Cherry and sage", brand: "#77272b", deep: "#2f0707", accent: "#a8b889", soft: "#faf6e2" },
  { id: "moss-olive", name: "Moss and olive", brand: "#364129", deep: "#1a1f12", accent: "#9e973d", soft: "#faf6e2" },
  // Calm and clean for mum and baby pages: mostly white, soft baby blue, with a deeper blue for buttons so they still stand out.
  { id: "baby-blue", name: "Baby blue and white", brand: "#15729c", deep: "#0e3a52", accent: "#bfe7f5", soft: "#e4f5fc" },
];

const paletteOf = (id?: string): Palette => PALETTES.find((palette) => palette.id === id) ?? DEFAULT_PALETTE;

type Rgb = [number, number, number];
const toRgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const toHex = (rgb: Rgb) => `#${rgb.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
/** `amount` of the second colour mixed into the first. */
const mix = (a: string, b: string, amount: number) => { const [x, y] = [toRgb(a), toRgb(b)]; return toHex(x.map((n, i) => n + (y[i] - n) * amount) as Rgb); };

const channel = (n: number) => { const c = n / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const luminance = (hex: string) => { const [r, g, b] = toRgb(hex); return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b); };
const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
/** How colourful a colour is, from 0 (grey) to 255. */
const chroma = (hex: string) => { const rgb = toRgb(hex); return Math.max(...rgb) - Math.min(...rgb); };
/** A light, washed-out accent (cream, beige, pale pink) that would vanish as a button on a white page. */
const fadesOnWhite = (hex: string) => contrast(hex, "#ffffff") < 1.6 && chroma(hex) < 60;

/** The CSS variables a product page sets on its wrapper. Nothing is returned for the standard palette. */
export function paletteVars(id?: string): Record<string, string> | undefined {
  const palette = paletteOf(id);
  if (palette.id === DEFAULT_PALETTE.id) return undefined;
  const { brand, deep, accent, soft } = palette;
  const rgb = (hex: string) => toRgb(hex).join(", ");
  // Main buttons use the accent when it stands out, and the brand colour when the accent is too pale to see on white.
  const cta: Record<string, string> = fadesOnWhite(accent) ? { "--cta": brand, "--cta-ink": "#ffffff", "--cta-hover": deep, "--cta-hover-ink": "#ffffff" } : {};
  return {
    ...cta,
    "--brand": brand, "--brand-deep": deep, "--ink": deep, "--neon": accent,
    "--neon-ink": contrast(accent, deep) >= 7 ? deep : "#101828",
    "--soft": mix(soft, "#ffffff", 0.55), "--soft-2": mix(soft, "#ffffff", 0.25),
    "--body": mix(deep, "#ffffff", 0.2), "--muted": mix(deep, "#ffffff", 0.3),
    "--tint": mix(brand, "#ffffff", 0.93), "--tint-line": mix(brand, "#ffffff", 0.8), "--on-brand": mix(brand, "#ffffff", 0.93),
    "--line": `rgba(${rgb(brand)}, .16)`, "--brand-rgb": rgb(brand), "--ink-rgb": rgb(deep),
  };
}
