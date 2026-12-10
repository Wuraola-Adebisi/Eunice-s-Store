const steps = [
  ["Choose and add to cart", "Pick your options on this page and add it to your cart."],
  ["Pay securely online", "Choose park pickup or home delivery at checkout. We do not take payment at the door."],
  ["Get your delivery code", "We email your receipt and a 4-digit code. Keep it for delivery."],
  ["Say the code on arrival", "The rider or park agent hands your order over once it matches."],
] as const;

export default function HowToOrder() {
  return (
    <ol className="lp-know-steps">
      {steps.map(([title, body], i) => <li key={title}><span>{i + 1}</span><div><strong>{title}</strong><p>{body}</p></div></li>)}
    </ol>
  );
}
