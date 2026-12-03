import { CheckCircle2, Heart, Layers3, MessageCircle } from "lucide-react";

const promises = [
  { text: "A small, considered collection", Icon: Layers3 },
  { text: "Pieces chosen for everyday spaces", Icon: Heart },
  { text: "Clear product information as the store opens", Icon: CheckCircle2 },
  { text: "Questions are always welcome", Icon: MessageCircle },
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

export default function StorePromises() {
  return (
    <section className="promise-marquee" aria-label="What guides the collection">
      <div className="promise-track">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
