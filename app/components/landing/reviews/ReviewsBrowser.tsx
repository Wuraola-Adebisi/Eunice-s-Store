"use client";

import { gaEvent } from "../../../lib/analytics";
import { useEffect, useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { Review } from "../../../lib/landing-content";
import { Stars } from "../Graphics";
import ReviewCard from "./ReviewCard";
import ReviewPhotos from "./ReviewPhotos";

type Rating = { average: number; count: number; stars: number[] };
const PAGE = 6;

/** Words that put a review under a topic, so a shopper can jump to what worries them most. */
const TOPICS: { id: string; label: string; words: RegExp }[] = [
  { id: "trust", label: "Paying safely", words: /\b(pay|paid|paying|upfront|code|receipt|trust|scam|burnt|cac|legit|genuine|original|nervous|worried|scared|risk)/i },
  { id: "delivery", label: "Delivery", words: /\b(deliver|arriv|rider|park|days?|came|picked it up|on time)/i },
  { id: "packing", label: "Packaging", words: /\b(pack|box|foam|wrapped|taped|crushed|scratch|one piece|dust bag)/i },
  { id: "quality", label: "Quality", words: /\b(quality|leather|stitch|finish|sturdy|solid|well made|neat|lining|hardware|last)/i },
  { id: "pictures", label: "As pictured", words: /\b(picture|photo|pictured|same colour|same as)/i },
  { id: "fit", label: "Size and fit", words: /\b(size|fit|fits|snug|tight|small|wide|measurement)/i },
  { id: "help", label: "Customer care", words: /\b(whatsapp|answered|replied|exchange|customer service|asked)/i },
];

type Filter = "all" | "photos" | "5" | "4" | "low" | `topic:${string}`;
type Sort = "recent" | "high" | "low" | "photos";

const textOf = (r: Review) => `${r.title ?? ""} ${r.body}`;

export default function ReviewsBrowser({ reviews, rating, alt, image }: { reviews: Review[]; rating: Rating | null; alt: string; image?: string }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("recent");
  const [shown, setShown] = useState(PAGE);
  // Phones start with three reviews so the page keeps moving. "Show more" still adds a full page.
  useEffect(() => { if (window.matchMedia("(max-width: 760px)").matches) setShown(3); }, []);

  const photos = useMemo(() => reviews.flatMap((r) => r.photos ?? []), [reviews]);
  const topics = useMemo(() => TOPICS.map((t) => ({ ...t, count: reviews.filter((r) => t.words.test(textOf(r))).length })).filter((t) => t.count > 0), [reviews]);

  const match = (r: Review, f: Filter) => {
    if (f === "all") return true;
    if (f === "photos") return !!r.photos?.length;
    if (f === "5") return Math.round(r.rating) === 5;
    if (f === "4") return Math.round(r.rating) === 4;
    if (f === "low") return Math.round(r.rating) <= 3;
    const topic = TOPICS.find((t) => `topic:${t.id}` === f);
    return topic ? topic.words.test(textOf(r)) : true;
  };
  const count = (f: Filter) => reviews.filter((r) => match(r, f)).length;

  const list = useMemo(() => {
    const out = reviews.filter((r) => match(r, filter));
    const time = (r: Review) => (r.date ? new Date(r.date).getTime() : 0);
    return out.sort((a, b) => sort === "high" ? b.rating - a.rating || time(b) - time(a)
      : sort === "low" ? a.rating - b.rating || time(b) - time(a)
      : sort === "photos" ? (b.photos?.length ?? 0) - (a.photos?.length ?? 0) || time(b) - time(a)
      : time(b) - time(a));
    // match only reads the filter it is given
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviews, filter, sort]);

  const pick = (f: Filter) => { const next = f === filter ? "all" : f; setFilter(next); setShown(PAGE); gaEvent("review_filter", { filter: String(next) }); };
  type Chip = { id: Filter; label: string; n: number };
  const chips: Chip[] = ([
    { id: "all", label: "All", n: reviews.length },
    { id: "photos", label: "With photos", n: count("photos") },
    { id: "5", label: "5 stars", n: count("5") },
    { id: "4", label: "4 stars", n: count("4") },
    { id: "low", label: "3 stars and below", n: count("low") },
    ...topics.map((t) => ({ id: `topic:${t.id}` as Filter, label: t.label, n: t.count })),
  ] as Chip[]).filter((c) => c.id === "all" || c.n > 0);

  return (
    <div className="rv-layout">
      <aside className="rv-side">
        {rating && (
          <div className="rv-summary">
            <div className="rv-score"><strong>{rating.average.toFixed(1)}</strong><Stars rating={rating.average} /><span>{rating.count} {rating.count === 1 ? "review" : "reviews"}</span></div>
            <ul className="rv-bars" aria-label="Reviews by star rating. Tap a row to see only those">
              {rating.stars.map((n, i) => {
                const star = 5 - i;
                const f: Filter = star === 5 ? "5" : star === 4 ? "4" : "low";
                return (
                  <li key={star}>
                    <button type="button" disabled={!n} aria-pressed={filter === f} onClick={() => pick(f)}>
                      <span>{star} star</span><i><b style={{ width: `${rating.count ? (n / rating.count) * 100 : 0}%` }} /></i><span>{n}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <p className="rv-policy"><ShieldCheck size={18} aria-hidden="true" /><span>Reviews marked <strong>Verified buyer</strong> come from orders on record. We show every rating, low ones included, and we never edit what buyers write.</span></p>
      </aside>

      <div className="rv-main">
        {photos.length > 0 && (
          <div className="rv-gallery">
            <p className="rv-note">{photos.length} {photos.length === 1 ? "photo" : "photos"} from buyers</p>
            <ReviewPhotos photos={photos} alt={`Buyer photo: ${alt}`} />
          </div>
        )}

        <div className="rv-tools">
          <div className="rv-chips" role="group" aria-label="Show reviews">
            {chips.map((c) => <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => pick(c.id)}>{c.label} <em>{c.n}</em></button>)}
          </div>
          <label className="rv-sort">Sort
            <select value={sort} onChange={(e) => { setSort(e.target.value as Sort); setShown(PAGE); }}>
              <option value="recent">Most recent</option>
              <option value="high">Highest rated</option>
              <option value="low">Lowest rated</option>
              <option value="photos">With photos first</option>
            </select>
          </label>
        </div>

        <ul className="rv-list" aria-live="polite">{list.slice(0, shown).map((review, i) => <ReviewCard key={`${review.name}-${review.date}-${i}`} review={review} alt={alt} image={image} />)}</ul>

        <div className="rv-more">
          <p>Showing {Math.min(shown, list.length)} of {list.length}{filter !== "all" ? ` (${reviews.length} in total)` : ""}</p>
          {shown < list.length && <button type="button" className="lp-cta lp-cta-ghost" onClick={() => { setShown((n) => n + PAGE); gaEvent("review_more", { shown: shown + PAGE }); }}>Show {Math.min(PAGE, list.length - shown)} more reviews</button>}
          {filter !== "all" && <button type="button" className="rv-clear" onClick={() => pick("all")}>See all reviews</button>}
        </div>
      </div>
    </div>
  );
}
