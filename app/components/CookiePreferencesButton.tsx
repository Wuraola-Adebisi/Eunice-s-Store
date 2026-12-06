"use client";
import { Settings2 } from "lucide-react";
export default function CookiePreferencesButton() {
  return <button type="button" className="footer-cookie-button" onClick={() => window.dispatchEvent(new Event("open-cookie-preferences"))}><Settings2 size={15} aria-hidden="true"/> Cookie preferences</button>;
}
