import SectionPhoto from "../SectionPhoto";
import Link from "next/link";

/** A full-width promise before the questions. The wording follows the returns policy page. */
export default function GuaranteeBanner({ days, title, body, badge, link, photo, alt = "" }: { days: number; title: string; body: string; badge: string; link: string; photo?: string; alt?: string }) {
  return (
    <div className="lp-wrap lp-guarantee">
      <div className="lp-guarantee-art">
        {photo && <SectionPhoto src={photo} alt={alt} shape="round" />}
        <span className="lp-guarantee-badge" aria-hidden="true"><b>{days}</b><i>{badge}</i></span>
      </div>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <Link className="lp-cta lp-cta-inline" href="/returns">{link}</Link>
    </div>
  );
}
