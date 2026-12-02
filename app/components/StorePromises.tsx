import { MessageCircle, RotateCcw, ScanSearch, Sparkles, Truck } from "lucide-react";

const promises = [
  { text: "Considered selection", Icon: Sparkles },
  { text: "Delivery in Ibadan, Lagos and beyond", Icon: Truck },
  { text: "Clear information on every piece", Icon: ScanSearch },
  { text: "7 day change-of-mind returns", Icon: RotateCcw },
  { text: "Real answers when you need them", Icon: MessageCircle },
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="promise-group" aria-hidden={hidden || undefined}>
      {promises.map(({ text, Icon }) => (
        <li className="promise-item" key={text}>
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  );
}

/** A slow strip of store promises. It pauses on hover or touch and stands still for reduced motion. */
export default function StorePromises() {
  return (
    <section className="promise-marquee" aria-label="Our commitments">
      <div className="promise-track">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
