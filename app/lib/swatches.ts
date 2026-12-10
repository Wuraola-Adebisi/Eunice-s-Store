const COLOURS: Record<string, string> = {
  rust: "#b4532a", blush: "#f0c4bd", sky: "#8ec5ea", teal: "#1f7a7a", olive: "#7a8040", cream: "#f3e8cf", amber: "#e0a030",
  black: "#17181c", white: "#ffffff", brown: "#6b4226", tan: "#c49a6c", camel: "#c19a6b", red: "#c2321f", blue: "#1749b8", navy: "#0b2868",
  green: "#2f7d4f", grey: "#9aa0ac", gray: "#9aa0ac", pink: "#ef9ab8", yellow: "#f2d450", orange: "#ef8a2d", purple: "#7a4cc2", beige: "#d9c7a5",
  gold: "#c9a227", silver: "#bfc3cc", burgundy: "#6d1f2e", cognac: "#9a5a2b",
};

/** Colours named in an option value, in order. "Rust and blush stripe" gives rust and blush. Empty when the value names no colour. */
export function swatchColours(value: string): string[] {
  return value.toLowerCase().split(/[^a-z]+/).map((word) => COLOURS[word]).filter(Boolean).slice(0, 2);
}

/** True for options that are about colour or look, so they get swatches. */
export const isColourOption = (name: string) => /style|colou?r|finish|shade|design/i.test(name);
