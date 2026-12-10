import { formatPrice } from "../../lib/products";

export type DeliveryType = "park" | "home";

type Props = { type: DeliveryType; onType: (type: DeliveryType) => void; free: boolean; parkFeeKobo: number; homeFeeKobo: number };

const fee = (free: boolean, kobo: number) => (free ? "Free" : formatPrice(kobo));

export default function DeliveryFields({ type, onType, free, parkFeeKobo, homeFeeKobo }: Props) {
  const park = type === "park";
  return (
    <div className="checkout-form-section">
      <h2>Delivery</h2>
      <div className="delivery-choice" role="radiogroup" aria-label="Delivery method">
        <label className={park ? "is-selected" : ""}>
          <input type="radio" name="deliveryType" checked={park} onChange={() => onType("park")} />
          <span className="choice-title">Park pickup</span>
          <span className="choice-note">Collect at a motor park</span>
          <span className="choice-fee">{fee(free, parkFeeKobo)}</span>
        </label>
        <label className={park ? "" : "is-selected"}>
          <input type="radio" name="deliveryType" checked={!park} onChange={() => onType("home")} />
          <span className="choice-title">Home delivery</span>
          <span className="choice-note">A rider brings it to you</span>
          <span className="choice-fee">{fee(free, homeFeeKobo)}</span>
        </label>
      </div>
      <div className="checkout-fields">
        <label className="field-wide">{park ? "Park name and address" : "Street address"}
          <input name="address" autoComplete={park ? "off" : "street-address"} required minLength={5} maxLength={500} placeholder={park ? "e.g. Iwo Road Motor Park, Iwo Road" : undefined} />
        </label>
        <label>City<input name="city" autoComplete="address-level2" required maxLength={120} /></label>
        <label>State<input name="state" autoComplete="address-level1" required maxLength={120} /></label>
        {!park && <label className="field-wide">Delivery notes <span>(optional)</span><textarea name="notes" rows={2} maxLength={500} placeholder="Landmarks or anything the rider should know" /></label>}
      </div>
      <p className="code-note">You pay online now, never on delivery. We email a 4-digit code to say to the {park ? "park agent" : "rider"} when you collect.</p>
    </div>
  );
}
