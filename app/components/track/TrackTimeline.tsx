const day = new Intl.DateTimeFormat("en-NG", { weekday: "short", day: "numeric", month: "short", timeZone: "Africa/Lagos" });
const when = (iso: string | null) => (iso ? day.format(new Date(iso)) : "");

type Props = { status: string; paidAt: string | null; shippedAt: string | null; deliveredAt: string | null };

/** Paid, on the way, delivered. Steps already reached are filled in. */
export default function TrackTimeline({ status, paidAt, shippedAt, deliveredAt }: Props) {
  const reached = status === "delivered" ? 3 : status === "shipped" ? 2 : 1;
  const steps = [
    { label: "Paid", date: when(paidAt) },
    { label: "On the way", date: when(shippedAt) },
    { label: "Delivered", date: when(deliveredAt) },
  ];
  return (
    <ol className="track-steps" aria-label="Order progress">
      {steps.map((step, i) => (
        <li key={step.label} className={i < reached ? "is-done" : undefined} aria-current={i === reached - 1 ? "step" : undefined}>
          <strong>{step.label}</strong>
          {i < reached && step.date && <small>{step.date}</small>}
        </li>
      ))}
    </ol>
  );
}
