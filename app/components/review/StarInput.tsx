"use client";

const words = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

/** Five tappable stars as a radio group. */
export default function StarInput({ value, onChange, name }: { value: number; onChange: (n: number) => void; name: string }) {
  return (
    <fieldset className="star-input">
      <legend>Your rating {value > 0 && <b>{words[value]}</b>}</legend>
      <div>
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={n <= value ? "is-on" : ""}>
            <input type="radio" name={name} value={n} checked={value === n} onChange={() => onChange(n)} />
            <span aria-hidden="true">&#9733;</span>
            <span className="sr-only">{n} {n === 1 ? "star" : "stars"}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
