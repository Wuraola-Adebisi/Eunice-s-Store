"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X, Settings2 } from "lucide-react";
import { CONSENT_EVENT, CONSENT_KEY } from "../lib/consent";

type Preferences = { essential: true; analytics: boolean; marketing: boolean };
const STORAGE_KEY = CONSENT_KEY;
const defaultPreferences: Preferences = { essential: true, analytics: false, marketing: false };

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Preferences;
        setPreferences({ essential: true, analytics: Boolean(parsed.analytics), marketing: Boolean(parsed.marketing) });
      } else setVisible(true);
    } catch { setVisible(true); }
    const reopen = () => { setVisible(true); setOpen(true); };
    window.addEventListener("open-cookie-preferences", reopen);
    return () => window.removeEventListener("open-cookie-preferences", reopen);
  }, []);

  function save(next: Preferences) {
    setPreferences(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    window.dispatchEvent(new Event(CONSENT_EVENT));
    setVisible(false);
    setOpen(false);
  }

  if (!visible) return null;
  return <div className="cookie-consent" role="region" aria-label="Cookie preferences">
    {!open ? <div className="cookie-banner">
      <div className="cookie-copy"><p>We use essential cookies to run the store. Analytics and marketing cookies are optional. <Link href="/privacy">Privacy policy</Link></p></div>
      <div className="cookie-actions"><button type="button" className="button-secondary" onClick={() => setOpen(true)}><Settings2 size={16}/> Preferences</button><button type="button" className="button-secondary" onClick={() => save(defaultPreferences)}>Reject optional</button><button type="button" className="button-primary" onClick={() => save({ essential: true, analytics: true, marketing: true })}>Accept all</button></div>
    </div> : <div className="cookie-panel" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <div className="cookie-panel-head"><div><span className="eyebrow">Your choices</span><h2 id="cookie-title">Cookie preferences</h2></div><button type="button" className="icon-button" aria-label="Close preferences" onClick={() => setOpen(false)}><X size={20}/></button></div>
      <p>Choose which optional cookies you allow. Essential cookies keep core store features working and cannot be switched off.</p>
      <div className="cookie-option"><div><strong>Essential</strong><span>Cart, security and basic site functions.</span></div><input type="checkbox" checked disabled aria-label="Essential cookies always enabled"/></div>
      <label className="cookie-option"><div><strong>Analytics</strong><span>Help us understand how visitors use the store.</span></div><input type="checkbox" checked={preferences.analytics} onChange={(event) => setPreferences((current) => ({ ...current, analytics: event.target.checked }))}/></label>
      <label className="cookie-option"><div><strong>Marketing</strong><span>Support relevant campaigns and advertising.</span></div><input type="checkbox" checked={preferences.marketing} onChange={(event) => setPreferences((current) => ({ ...current, marketing: event.target.checked }))}/></label>
      <div className="cookie-actions"><button type="button" className="button-secondary" onClick={() => save(defaultPreferences)}>Reject optional</button><button type="button" className="button-primary" onClick={() => save(preferences)}>Save preferences</button></div>
    </div>}
  </div>;
}
