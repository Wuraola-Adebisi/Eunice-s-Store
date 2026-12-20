import Link from "next/link";
import { formatPrice } from "../../lib/products";
import type { PricedCart } from "../../lib/pricing";
import { useCurrency } from "../CurrencyProvider";
import type { useDiscount } from "./useDiscount";
import { giftLabel } from "../../lib/gift";

type Props = { priced: PricedCart; discount: ReturnType<typeof useDiscount> };

export default function OrderSummary({ priced, discount }: Props) {
  const currency = useCurrency();
  const feeText = priced.freeDelivery ? "Free" : formatPrice(priced.deliveryFeeKobo);
  return (
    <aside className="checkout-order">
      <h2>Order summary</h2>
      {!discount.applied && (
        <details className="discount-box">
          <summary>Have a discount code?</summary>
          <div>
            <input aria-label="Discount code" value={discount.text} onChange={(event) => discount.setText(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); void discount.apply(discount.text); } }} autoComplete="off" autoCapitalize="characters" maxLength={32} />
            <button type="button" className="button-secondary" onClick={() => discount.apply(discount.text)}>Apply</button>
          </div>
          {discount.message && <p role="status">{discount.message}</p>}
        </details>
      )}
      {priced.lines.map((line) => (
        <div className="checkout-order-line" key={line.product.id + JSON.stringify(line.options)}>
          <span>{line.product.name} <small>x {line.quantity}{line.freeUnits > 0 ? `, ${line.freeUnits} free` : ""}</small>{Object.keys(line.options).length > 0 && <small className="order-options">{Object.values(line.options).join(" · ")}</small>}</span>
          <strong>{formatPrice(line.totalKobo)}</strong>
        </div>
      ))}
      {priced.gifts.length > 0 && <p className="summary-gifts">Free gift: {priced.gifts.map((gift) => giftLabel(gift)).join(", ")}</p>}
      {priced.discountKobo > 0 && <div className="checkout-order-line summary-saved"><span>Discount ({priced.discountCode}) <button type="button" className="text-link" onClick={discount.clear}>Remove</button></span><strong>-{formatPrice(priced.discountKobo)}</strong></div>}
      <div className="checkout-order-line"><span>Delivery</span><strong>{feeText}</strong></div>
      <div className="checkout-order-total"><span>Total</span><strong>{formatPrice(priced.totalKobo)}</strong></div>
      {currency.current.code !== "NGN" && <p className="checkout-cur-note">You pay in naira. That is about {currency.format(priced.totalKobo)}. Your bank sets the final rate.</p>}
      <Link className="text-link" href="/cart">Edit cart</Link>
    </aside>
  );
}
