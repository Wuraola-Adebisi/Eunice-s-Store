import { CreditCard, Landmark } from "lucide-react";

/** The ways to pay on the secure checkout page. Only methods the payment provider confirms for naira orders belong here. */
export default function PaymentMethods() {
  return (
    <ul className="pay-methods" aria-label="Ways to pay">
      <li><CreditCard size={18} aria-hidden="true" />Nigerian bank cards</li>
      <li><Landmark size={18} aria-hidden="true" />Bank transfer</li>
    </ul>
  );
}
