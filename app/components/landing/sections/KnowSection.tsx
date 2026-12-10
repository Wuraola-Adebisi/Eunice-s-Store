import { MessageCircle } from "lucide-react";
import type { ProductRecord } from "../../../lib/cms";
import type { StoreSettings } from "../../../lib/settings";
import { formatPrice } from "../../../lib/products";
import { PriceText } from "../../Price";
import HowToOrder from "./HowToOrder";

type Props = { product: ProductRecord; settings: StoreSettings; faqs: [string, string][] };

function specsOf(product: ProductRecord, settings: StoreSettings): [string, string][] {
  const { landing } = product;
  const stock = product.availability === "inStock" ? "In stock" : product.availability === "comingSoon" ? "Coming soon" : "Sold out";
  return [
    ...(landing.specs ?? []),
    ["Price", formatPrice(product.priceKobo)],
    ...landing.options.map((o) => [o.name, o.values.join(", ")] as [string, string]),
    ["Availability", stock],
    ["Delivery", `${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days, by park pickup or home delivery`],
    ["Returns", `${settings.returnDays} days, unused and in original packaging`],
  ];
}

export default function KnowSection({ product, settings, faqs }: Props) {
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  return (
    <div className="lp-wrap lp-split lp-know lp-faq">
      <div className="lp-copy">
        <h2 className="lp-h2">Good to know</h2>
        <div className="lp-ask">
          <MessageCircle size={26} aria-hidden="true" />
          <div><h3>Still deciding?</h3><p>Ask us anything. We reply quickly.</p></div>
          <a className="lp-cta lp-cta-inline" href={wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hi, I have a question about the ${product.name}`)}` : `mailto:${settings.supportEmail}`} rel="noopener">{wa ? "Chat on WhatsApp" : "Email us"}</a>
        </div>
      </div>
      <div className="lp-faq-list">
        <details><summary>How to order</summary><HowToOrder /></details>
        <details><summary>Details and sizes</summary><dl className="lp-specs">{specsOf(product, settings).map(([k, v]) => <div key={k}><dt>{k}</dt><dd><PriceText text={v} /></dd></div>)}</dl></details>
        <details><summary>Delivery and returns</summary><p>{`Delivery takes ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days. You can return unused items in their original packaging within ${settings.returnDays} days of delivery.`} <a href="/returns">Full returns policy</a></p></details>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p><PriceText text={a} /></p></details>)}
      </div>
    </div>
  );
}
