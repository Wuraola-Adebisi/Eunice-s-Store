import { Lock, MessageCircle, Truck } from "lucide-react";

const items = [
  { title: "Park or home delivery", text: "Collect nearby or have it brought to you.", Icon: Truck },
  { title: "Secure checkout", text: "Pay securely online through Bachs.", Icon: Lock },
  { title: "Real people to talk to", text: "Message us before or after you order.", Icon: MessageCircle },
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
