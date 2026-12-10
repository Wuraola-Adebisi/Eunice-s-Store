"use client";

import { ArrowUp } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useEffect, useState } from "react";
import { useStoreData, useText } from "./StoreData";


export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { settings } = useStoreData();
  const text = useText();
  const WHATSAPP_NUMBER = (settings.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 900);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!showTop && !WHATSAPP_NUMBER) return null;

  return (
    <div className="floating-actions">
      {showTop && (
        <button type="button" className="fab fab-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={22} aria-hidden="true" />
        </button>
      )}
      {WHATSAPP_NUMBER && (
        <a className="fab fab-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text("foot.whatsapp"))}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
          <WhatsAppIcon size={28} />
        </a>
      )}
    </div>
  );
}
