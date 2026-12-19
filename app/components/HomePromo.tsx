import Link from "next/link";
import { getPromo, lagosMoment, promoLive } from "../lib/promo";
import SectionPhoto from "./landing/SectionPhoto";
import PromoCountdown from "./PromoCountdown";
import { Sparkle } from "./landing/Graphics";

/** The big offer banner. Set in Admin > Promo banner. Hidden when switched off or once the offer has ended. */
export default async function HomePromo({ place }: { place: "home" | "shop" }) {
  const promo = await getPromo();
  if (!promoLive(promo) || (place === "shop" && !promo.onShop)) return null;
  const end = lagosMoment(promo.endsAt);
  const external = /^https?:\/\//.test(promo.link);
  const button = promo.button.trim() && promo.link.trim();
  return (
    <section className={`promo promo-${promo.theme} promo-at-${place}`} aria-label={promo.title}>
      <div className="promo-inner">
        <div className="promo-copy">
          {promo.eyebrow.trim() && <p className="promo-eyebrow">{promo.eyebrow}</p>}
          <h2 className="promo-title">{promo.title}</h2>
          {promo.text.trim() && <p className="promo-text">{promo.text}</p>}
          {promo.countdown && end && <PromoCountdown endsAt={end.toISOString()} />}
          {button && (external
            ? <a className="promo-button" href={promo.link} rel="noopener" data-track="promo_click" data-track-label={place}>{promo.button}</a>
            : <Link className="promo-button" href={promo.link} data-track="promo_click" data-track-label={place}>{promo.button}</Link>)}
        </div>
        <div className="promo-art">
          {promo.media.trim()
            ? <SectionPhoto src={promo.media} alt={promo.title} fit={promo.fit} shape="square" className="promo-media" />
            : <span className="promo-shape" aria-hidden="true"><Sparkle size={64} /><Sparkle size={28} /></span>}
        </div>
      </div>
    </section>
  );
}
