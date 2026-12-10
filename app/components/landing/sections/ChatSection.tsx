import WhatsAppIcon from "../../WhatsAppIcon";
import type { ProductRecord } from "../../../lib/cms";
import type { StoreSettings } from "../../../lib/settings";

/** A section of its own for buyers who want to ask a person before paying. */
export default function ChatSection({ product, settings }: { product: ProductRecord; settings: StoreSettings }) {
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  const href = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hi, I have a question about the ${product.name}`)}` : `mailto:${settings.supportEmail}`;
  return (
    <div className="lp-wrap lp-chat">
      <span className="lp-chat-icon"><WhatsAppIcon size={56} /></span>
      <div>
        <h2>Still deciding?</h2>
        <p>Prefer to chat? We usually reply within a few hours.</p>
      </div>
      <a className="lp-cta lp-cta-inline" href={href} rel="noopener">{wa ? "Chat on WhatsApp" : "Email us"}</a>
    </div>
  );
}
