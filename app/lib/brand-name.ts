/** Splits a leading "The" off the store name so the logo can set it small and raised. */
export function splitBrandName(name: string): { pre: string; main: string } {
  const match = /^(the)\s+(.+)$/i.exec(name.trim());
  return match ? { pre: match[1], main: match[2] } : { pre: "", main: name.trim() };
}
