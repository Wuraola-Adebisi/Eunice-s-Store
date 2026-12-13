import SectionPhoto from "../SectionPhoto";
import WhatsAppIcon from "../../WhatsAppIcon";
import type { ProductRecord } from "../../../lib/cms";
import type { StoreSettings } from "../../../lib/settings";

/** A section of its own for buyers who want to ask a person before paying. */
export default function ChatSection({ product, settings, title, body, button, emailButton, message, photo }: { product: ProductRecord; settings: StoreSettings; title: string; body: string; button: string; emailButton: string; message: string; photo?: string }) {
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  const href = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(message)}` : `mailto:${settings.supportEmail}`;
  return (
    <div className="lp-wrap lp-chat">
      <span className="lp-chat-art">
        {photo && <SectionPhoto src={photo} alt={product.imageAlt} shape="round" />}
        <span className="lp-chat-icon"><WhatsAppIcon size={photo ? 34 : 56} /></span>
      </span>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <a className="lp-cta lp-cta-inline" href={href} rel="noopener">{wa ? button : emailButton}</a>
    </div>
  );
}
