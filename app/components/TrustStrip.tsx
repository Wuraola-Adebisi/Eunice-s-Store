import { Lock, MessageCircle, RefreshCw, Truck } from "lucide-react";

const items = [
  { title: "Park or home delivery", text: "A 4-digit code protects your order.", Icon: Truck },
  { title: "Secure checkout", text: "Pay securely online through Bachs.", Icon: Lock },
  { title: "7-day change of mind", text: "Unused, in original packaging.", Icon: RefreshCw },
  { title: "Real people to talk to", text: "Email us any time.", Icon: MessageCircle },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Shopping with us">
      <ul>
        {items.map(({ title, text, Icon }) => (
          <li key={title}>
            <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
            <div><strong>{title}</strong><span>{text}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
