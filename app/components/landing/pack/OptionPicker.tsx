import Swatch from "./Swatch";
import { isColourOption } from "../../../lib/swatches";

type Props = { name: string; values: string[]; value: string; onChange: (value: string) => void; group: string };

/** One option as a row of tappable chips. Colour options carry a swatch. */
export default function OptionPicker({ name, values, value, onChange, group }: Props) {
  const colour = isColourOption(name);
  const small = values.length > 5 && values.every((v) => v.length <= 4);
  return (
    <fieldset className="opt">
      <legend>{name}{value && <b>{value}</b>}</legend>
      <div className={small ? "opt-chips is-small" : "opt-chips"}>
        {values.map((v) => (
          <label key={v} className={v === value ? "opt-chip is-on" : "opt-chip"}>
            <input type="radio" name={group} checked={v === value} onChange={() => onChange(v)} />
            {colour && <Swatch value={v} />}
            <span>{v}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
