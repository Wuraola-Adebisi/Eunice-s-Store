import { Sparkle } from "./Graphics";

/** A moving strip of the real perks, placed straight under the buy box. */
export default function PerksStrip({ perks }: { perks: string[] }) {
  return (
    <div className="lp-ticker" aria-label="Perks">
      <div className="lp-ticker-track">
        {[...perks, ...perks].map((text, i) => <span key={i} aria-hidden={i >= perks.length}>{text}<Sparkle size={16} /></span>)}
      </div>
    </div>
  );
}
