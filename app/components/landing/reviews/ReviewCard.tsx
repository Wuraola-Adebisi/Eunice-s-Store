import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import type { Review } from "../../../lib/landing-content";
import { Stars } from "../Graphics";
import Avatar from "./Avatar";

const when = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "");

export default function ReviewCard({ review, alt }: { review: Review; alt: string }) {
  return (
    <li className="rv-card">
      <header>
        <Avatar name={review.name} />
        <div>
          <strong>{review.name}</strong>
          <span>{review.location}{review.location && review.date ? " · " : ""}{when(review.date)}</span>
        </div>
        {review.verified && <em className="rv-verified"><BadgeCheck size={15} aria-hidden="true" /> Verified buyer</em>}
      </header>
      <Stars rating={review.rating} />
      {review.title && <h3>{review.title}</h3>}
      <p>{review.body}</p>
      {review.photos && review.photos.length > 0 && (
        <div className="rv-photos">{review.photos.map((src) => <Image key={src} src={src} alt={`Photo from ${review.name}: ${alt}`} width={160} height={160} sizes="80px" />)}</div>
      )}
      {review.variant && <small>{review.variant}</small>}
    </li>
  );
}
