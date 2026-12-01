const promises = [
  { title: "Considered selection", detail: "Fewer pieces. Better reasons." },
  { title: "Clear information", detail: "Know what you're bringing home." },
  { title: "Helpful support", detail: "Real answers when you need them." },
];

export default function StorePromises() {
  return <section className="trust-row" aria-label="Our commitments">{promises.map((promise) => <div className="trust-item" key={promise.title}><strong>{promise.title}</strong><span>{promise.detail}</span></div>)}</section>;
}
