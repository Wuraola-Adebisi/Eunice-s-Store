import TrackTimeline from "./TrackTimeline";
import { formatPrice } from "../../lib/products";

export type TrackData = {
  number: string; status: string; deliveryType: string; parkName: string | null; paidAt: string | null; shippedAt: string | null; deliveredAt: string | null;
  items: { name: string; quantity: number; options: Record<string, string> }[]; deliveryCode: string | null; totalKobo: number; reviewToken?: string | null;
};

const titles: Record<string, string> = { pending: "Waiting for payment", paid: "Paid, being prepared", shipped: "On the way", delivered: "Delivered", cancelled: "Cancelled", refunded: "Refunded" };
const lines: Record<string, string> = {
  pending: "We have not received payment for this order yet. If you were charged, message us with your payment reference.",
  cancelled: "This order was cancelled.",
  refunded: "This order was refunded. Refunds usually reach your account within a few working days.",
};

export default function TrackResult({ data, whatsapp }: { data: TrackData; whatsapp: string }) {
  const live = ["paid", "shipped", "delivered"].includes(data.status);
  return (
    <div className="track-result" aria-live="polite">
      <h2>{titles[data.status] ?? data.status}</h2>
      <p>Order {data.number}{live && <>. {data.deliveryType === "park" ? `Pickup at ${data.parkName}.` : "Home delivery."}</>}</p>
      {lines[data.status] && <p>{lines[data.status]}</p>}
      {live && <TrackTimeline status={data.status} paidAt={data.paidAt} shippedAt={data.shippedAt} deliveredAt={data.deliveredAt} />}
      {data.items?.length > 0 && (
        <ul>{data.items.map((item, i) => <li key={i}>{item.name} x {item.quantity}{Object.values(item.options).length ? ` (${Object.values(item.options).join(", ")})` : ""}</li>)}</ul>
      )}
      {live && <p><strong>Total paid {formatPrice(data.totalKobo)}</strong></p>}
      {data.reviewToken && <p className="track-review"><a className="button-primary" href={`/review?token=${data.reviewToken}`}>Review your order</a></p>}
      {data.deliveryCode && <div className="code-card"><span>Your delivery code</span><strong>{data.deliveryCode}</strong><p>Say it to the rider or park agent when your order arrives.</p></div>}
      {whatsapp && <p className="track-help">Something not right? <a href={`https://wa.me/${whatsapp}`}>Message us on WhatsApp</a>. We usually reply within a few hours.</p>}
    </div>
  );
}
