"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import NewsletterForm from "./NewsletterForm";
import { useStoreData } from "./StoreData";
import { CONSENT_EVENT, CONSENT_KEY } from "../lib/consent";

const HIDDEN_ON = /^\/(admin|checkout|cart|track-order|unsubscribe|review|deliver)/;
const SNOOZE_DAYS = 14;

/**
 * A small sign-up card that slides up from the bottom after a while on shop pages.
 * Never on the cart, checkout or order pages, never over the cookie banner, never for someone already on the list,
 * and once closed it stays away for two weeks.
 */
export default function EmailPopup() {
  const { settings } = useStoreData();
  const popup = settings.emails?.popup;
  const code = settings.emails?.welcome.enabled ? settings.emails.welcome.code : "";
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (!popup?.enabled || HIDDEN_ON.test(path)) return;
    try {
      if (window.localStorage.getItem("stall-subscribed")) return;
      const closed = Number(window.localStorage.getItem("stall-popup-closed") ?? 0);
      if (Date.now() - closed < SNOOZE_DAYS * 86_400_000) return;
    } catch { return; }
    // Wait for the delay and for some real scrolling, so it never covers the first look at a product.
    let waited = false;
    let scrolled = false;
    // Never on top of the cookie banner: wait until the visitor has answered it.
    const answered = () => { try { return !!window.localStorage.getItem(CONSENT_KEY); } catch { return true; } };
    const show = () => { if (waited && scrolled && answered()) setOpen(true); };
    window.addEventListener(CONSENT_EVENT, show);
    const timer = window.setTimeout(() => { waited = true; show(); }, Math.max(5, popup.delaySeconds) * 1000);
    const onScroll = () => { if (window.scrollY > window.innerHeight * 0.6) { scrolled = true; show(); window.removeEventListener("scroll", onScroll); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); window.removeEventListener(CONSENT_EVENT, show); };
  }, [popup?.enabled, popup?.delaySeconds, path]);

  if (!open || !popup) return null;
  const close = () => { setOpen(false); try { window.localStorage.setItem("stall-popup-closed", String(Date.now())); } catch { /* storage blocked */ } };

  return (
    <aside className="email-popup" role="dialog" aria-labelledby="email-popup-title">
      <button type="button" className="email-popup-close" onClick={close} aria-label="Close"><X size={18} aria-hidden="true" /></button>
      {joined ? (
        <>
          <h2 id="email-popup-title">You are in.</h2>
          <p>{code ? <>Your code for your first order is <strong className="email-popup-code">{code}</strong>. It is in your inbox too.</> : "Watch your inbox for new arrivals and offers."}</p>
          <button type="button" className="button-primary" onClick={() => setOpen(false)}>Keep shopping</button>
        </>
      ) : (
        <>
          <h2 id="email-popup-title">{popup.title}</h2>
          <p>{popup.text}{code ? " Join and get a code for your first order." : ""}</p>
          <NewsletterForm source="popup" button="Join" done="" onDone={() => setJoined(true)} />
        </>
      )}
    </aside>
  );
}
