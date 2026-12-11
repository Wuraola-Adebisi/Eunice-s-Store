import { paymentLabels, paymentMethods } from "../lib/payment-methods";
import PaymentLogo from "./pay/PaymentLogo";

/** A row of small tiles for the ways to pay on the secure payment page. */
export default function PaymentMethods() {
  return (
    <div className="pay-block">
      <ul className="pay-methods" aria-label="Ways to pay">
        {paymentMethods.map((id) => <li key={id} title={paymentLabels[id]}><PaymentLogo id={id} /><span className="sr-only">{paymentLabels[id]}</span></li>)}
      </ul>
      <p className="pay-note">Pay by card or bank transfer. Payments are processed securely by Bachs.</p>
    </div>
  );
}
