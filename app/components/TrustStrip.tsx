import { Lock, MessageCircle, Truck } from "lucide-react";
import { getText } from "../lib/site-copy";

export default async function TrustStrip() {
  const text = await getText();
  const items = [
    { title: text("home.trust1Title"), text: text("home.trust1Text"), Icon: Truck },
    { title: text("home.trust2Title"), text: text("home.trust2Text"), Icon: Lock },
    { title: text("home.trust3Title"), text: text("home.trust3Text"), Icon: MessageCircle },
  ];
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
