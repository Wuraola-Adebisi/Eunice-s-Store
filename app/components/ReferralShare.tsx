"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { useStoreData } from "./StoreData";
import { gaEvent } from "../lib/analytics";

export type ReferralOffer = { code: string; friend: string; reward: string };

/** The buyer's own sharing code with one-tap sharing. Friends save on their first order and the buyer gets a thank-you code. */
export default function ReferralShare({ offer, heading = "Share the love" }: { offer: ReferralOffer; heading?: string }) {
  const { settings } = useStoreData();
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");
  useEffect(() => { setOrigin(window.location.origin); }, []);
  const link = `${origin}/?ref=${offer.code}`;
  const message = `I shop at ${settings.brand.name} and I think you will love it. Use my code ${offer.code} for ${offer.friend}: ${link}`;

  async function copy() {
    try { await navigator.clipboard.writeText(link); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
    gaEvent("share", { method: "copy", content_type: "referral" });
  }
  async function share() {
    gaEvent("share", { method: "native", content_type: "referral" });
    if (navigator.share) { try { await navigator.share({ text: message }); return; } catch { return; } }
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <aside className="refer-card" aria-labelledby="refer-title">
      <span className="refer-icon" aria-hidden="true"><Gift size={26} /></span>
      <div className="refer-copy">
        <h2 id="refer-title">{heading}</h2>
        <p>Your friends get <strong>{offer.friend}</strong>. When their order is paid, you get <strong>{offer.reward}</strong>, as many times as you share.</p>
      </div>
      <div className="refer-code"><span>Your code</span><strong>{offer.code}</strong></div>
      <div className="refer-actions">
        <a className="refer-wa" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" onClick={() => gaEvent("share", { method: "whatsapp", content_type: "referral" })}>Share on WhatsApp</a>
        <button type="button" className="refer-more" onClick={share}>More ways to share</button>
        <button type="button" className="refer-copy-btn" onClick={copy}>{copied ? <><Check size={16} aria-hidden="true" /> Link copied</> : <><Copy size={16} aria-hidden="true" /> Copy link</>}</button>
      </div>
    </aside>
  );
}
