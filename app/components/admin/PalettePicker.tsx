"use client";

import { PALETTES } from "../../lib/palettes";

type Props = { value?: string; onChange: (id: string) => void };

/** Preset colours for a product page. Each button shows the preset's four colours. */
export default function PalettePicker({ value, onChange }: Props) {
  const current = value ?? "default";
  return (
    <div className="ed-palettes ed-wide" role="group" aria-label="Page colours">
      {PALETTES.map((palette) => (
        <button key={palette.id} type="button" className="ed-palette" aria-pressed={current === palette.id} onClick={() => onChange(palette.id)}>
          <span className="ed-swatches" aria-hidden="true">
            {[palette.brand, palette.deep, palette.accent, palette.soft].map((colour) => <i key={colour} style={{ background: colour }} />)}
          </span>
          <span>{palette.name}</span>
        </button>
      ))}
    </div>
  );
}
