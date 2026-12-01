import { MessageCircle, ScanSearch, Sparkles } from "lucide-react";

const promises = [
  { title: "Considered selection", detail: "Fewer pieces. Better reasons.", Icon: Sparkles },
  { title: "Clear information", detail: "Know what you are bringing home.", Icon: ScanSearch },
  { title: "Helpful support", detail: "Real answers when you need them.", Icon: MessageCircle },
];

export default function StorePromises() {
  return (
    <section className="trust-row" aria-label="Our commitments">
      {promises.map(({ title, detail, Icon }) => (
        <div className="trust-item" key={title}>
          <Icon className="trust-icon" size={22} strokeWidth={1.75} aria-hidden="true" />
          <strong>{title}</strong>
          <span>{detail}</span>
        </div>
      ))}
    </section>
  );
}
