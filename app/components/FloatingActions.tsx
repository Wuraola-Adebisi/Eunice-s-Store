"use client";

import WhatsAppIcon from "./WhatsAppIcon";
import { useStoreData, useText } from "./StoreData";

export default function FloatingActions() {
  const { settings } = useStoreData();
  const text = useText();
  const number = (settings.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (!number) return null;

  return (
    <div className="floating-actions">
      <a className="fab fab-whatsapp" href={`https://wa.me/${number}?text=${encodeURIComponent(text("foot.whatsapp"))}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
