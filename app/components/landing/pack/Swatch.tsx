import { swatchColours } from "../../../lib/swatches";

/** A small round colour sample for an option value. Two colours split the circle. */
export default function Swatch({ value }: { value: string }) {
  const [a, b] = swatchColours(value);
  if (!a) return null;
  return <span className="swatch" aria-hidden="true" style={{ background: b ? `linear-gradient(135deg, ${a} 50%, ${b} 50%)` : a }} />;
}
