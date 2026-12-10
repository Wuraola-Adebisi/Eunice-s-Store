import { Stars } from "../Graphics";

type Props = { average: number; count: number; stars: number[] };

/** Big average with a bar for each star level. */
export default function RatingSummary({ average, count, stars }: Props) {
  return (
    <div className="rv-summary">
      <div className="rv-score"><strong>{average.toFixed(1)}</strong><Stars rating={average} /><span>{count} {count === 1 ? "review" : "reviews"}</span></div>
      <ul className="rv-bars" aria-label="Reviews by star rating">
        {stars.map((n, i) => (
          <li key={i}><span>{5 - i} star</span><i><b style={{ width: `${count ? (n / count) * 100 : 0}%` }} /></i><span>{n}</span></li>
        ))}
      </ul>
    </div>
  );
}
