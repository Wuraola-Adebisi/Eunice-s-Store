import Link from "next/link";

/** A full-width promise before the questions. The wording follows the returns policy page. */
export default function GuaranteeBanner({ days, title, body, badge, link }: { days: number; title: string; body: string; badge: string; link: string }) {
  return (
    <div className="lp-wrap lp-guarantee">
      <span className="lp-guarantee-badge" aria-hidden="true"><b>{days}</b><i>{badge}</i></span>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <Link className="lp-cta lp-cta-inline" href="/returns">{link}</Link>
    </div>
  );
}
