import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "../../lib/products";
import { KeepBrowsing, useFocused } from "../HomeLink";

export type ReceiptData = {
  orderNumber: string; name: string; email: string; paidAt: string | null; emailsOn?: boolean;
  deliveryCode: string; deliveryType: "home" | "park"; parkName: string | null; address: string | null; city: string | null; state: string | null;
  items: { productId: string; name: string; image: string; options: Record<string, string>; quantity: number; freeUnits: number; totalKobo: number }[];
  gifts: string[];
  /** The buyer's own sharing code, when sharing is switched on. */
  referral?: { code: string; friend: string; reward: string } | null;
  subtotalKobo: number; savingsKobo: number; discountCode: string | null; discountKobo: number; deliveryFeeKobo: number; totalKobo: number;
};

const trimStop = (text: string) => text.replace(/[.\s]+$/, "");

/** The receipt shown after a paid order. It mirrors the confirmation email. */
export default function Receipt({ data }: { data: ReceiptData }) {
  const focused = useFocused() && data.items.length > 0;
  const who = data.deliveryType === "park" ? "park agent" : "rider";
  const place = [data.deliveryType === "park" ? data.parkName : data.address, data.city, data.state].filter(Boolean).map((part) => trimStop(String(part))).join(", ");
  const paidOn = data.paidAt ? new Date(data.paidAt).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" }) : "";

  return (
    <section className="receipt" aria-labelledby="receipt-title">
      <header className="receipt-head">
        <span className="receipt-badge">Payment received</span>
        <h1 id="receipt-title">Thank you, {data.name.split(" ")[0] || "there"}.</h1>
        <p>
          Order <strong>{data.orderNumber}</strong>{paidOn && <> · {paidOn}</>}.{" "}
          {data.emailsOn ? `A copy of this receipt is on its way to ${data.email}.` : "Please save your order number and delivery code."}
        </p>
      </header>

      <div className="receipt-code">
        <span>Your delivery code</span>
        <div className="receipt-digits" aria-label={`Delivery code ${data.deliveryCode.split("").join(" ")}`}>
          {data.deliveryCode.split("").map((digit, index) => <b key={index} aria-hidden="true">{digit}</b>)}
        </div>
        <p>Say this code to the {who} when your order arrives. They only hand it over if it matches.</p>
      </div>

      <div className="receipt-body">
        <h2>Your order</h2>
        <ul className="receipt-items">
          {data.items.map((item, index) => {
            const options = Object.values(item.options).join(" · ");
            return (
              <li key={index}>
                <div className="receipt-thumb"><Image src={item.image} alt="" fill sizes="64px" /></div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{options}{options && " · "}Qty {item.quantity}{item.freeUnits > 0 && ` · ${item.freeUnits} free`}</span>
                </div>
                <b>{formatPrice(item.totalKobo)}</b>
              </li>
            );
          })}
        </ul>
        {data.gifts.length > 0 && <p className="receipt-gift">Free gift in your parcel: {data.gifts.join(", ")}</p>}

        <dl className="receipt-totals">
          <div><dt>Subtotal</dt><dd>{formatPrice(data.subtotalKobo)}</dd></div>
          {data.savingsKobo > 0 && <div><dt>Offer savings</dt><dd>You saved {formatPrice(data.savingsKobo)}</dd></div>}
          {data.discountKobo > 0 && <div><dt>Discount{data.discountCode ? ` (${data.discountCode})` : ""}</dt><dd>-{formatPrice(data.discountKobo)}</dd></div>}
          <div><dt>Delivery</dt><dd>{data.deliveryFeeKobo > 0 ? formatPrice(data.deliveryFeeKobo) : "Free"}</dd></div>
          <div className="receipt-total"><dt>Total paid</dt><dd>{formatPrice(data.totalKobo)}</dd></div>
        </dl>

        <h2>{data.deliveryType === "park" ? "Park pickup" : "Home delivery"}</h2>
        <p className="receipt-place">{place}</p>
      </div>

      <div className="receipt-next">
        <h2>What happens next</h2>
        <ol>
          <li>We pack your order and message you when it leaves.</li>
          <li>Keep your phone close. Your {who} may call you.</li>
          <li>When it arrives, say your 4-digit code to the {who}.</li>
        </ol>
        <div className="actions">
          {focused
            ? <Link className="button-primary" href={`/shop/${data.items[0].productId}`}>Back to {data.items[0].name}</Link>
            : <KeepBrowsing className="button-primary" whenFocused="hide" />}
          <Link className="button-secondary" href="/track-order">Track this order</Link>
        </div>
      </div>
    </section>
  );
}
