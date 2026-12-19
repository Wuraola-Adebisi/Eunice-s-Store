"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { analyticsAllowed, CONSENT_EVENT } from "../../lib/consent";
import { gaEvent } from "../../lib/analytics";
import { useStoreData } from "../StoreData";

/** Which product page this is, if any, so every event on it can be grouped by product. */
const productOnPage = () => document.querySelector<HTMLElement>("main[data-product]")?.dataset.product;

/**
 * Loads Google Analytics 4 once a measurement ID is saved in Admin > Settings and the visitor has allowed analytics cookies.
 * Besides page views and the shop events sent from the cart and checkout, it records on its own:
 * how far down a product page people get (section_view), section buttons, WhatsApp and email taps,
 * which questions people open, review filters and banner taps. These show in GA4 under Reports > Engagement > Events.
 */
export default function GoogleAnalytics() {
  const id = useStoreData().settings.gaMeasurementId ?? "";
  const path = usePathname();
  const started = useRef(false);

  useEffect(() => {
    if (!/^G-[A-Z0-9]{4,20}$/.test(id)) return;
    const start = () => {
      if (started.current || !analyticsAllowed()) return;
      started.current = true;
      if (window.gtag) return;
      window.dataLayer = window.dataLayer || [];
      // gtag must push the arguments object itself, as Google's snippet does.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = function gtag() { window.dataLayer!.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", id, { send_page_view: false });
      const tag = document.createElement("script");
      tag.async = true;
      tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(tag);
      gaEvent("page_view", { page_location: location.href, page_title: document.title });
    };
    start();
    window.addEventListener(CONSENT_EVENT, start);
    return () => window.removeEventListener(CONSENT_EVENT, start);
  }, [id]);

  // Page views on every route change after the first.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (started.current) gaEvent("page_view", { page_location: location.href, page_title: document.title });
  }, [path]);

  // Taps and opened questions, from anywhere on the page.
  useEffect(() => {
    if (!id) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const product_id = productOnPage();
      const tracked = target?.closest<HTMLElement>("[data-track]");
      if (tracked) gaEvent(tracked.dataset.track!, { label: tracked.dataset.trackLabel, product_id });
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (/wa\.me|whatsapp\.com/.test(href)) gaEvent("contact", { method: "whatsapp", product_id, link_text: link.textContent?.trim().slice(0, 60) });
      else if (href.startsWith("mailto:")) gaEvent("contact", { method: "email", product_id });
      else if (href.startsWith("tel:")) gaEvent("contact", { method: "phone", product_id });
    };
    const onToggle = (event: Event) => {
      const details = event.target as HTMLDetailsElement;
      if (details.tagName === "DETAILS" && details.open && details.dataset.faq) gaEvent("faq_open", { question: details.dataset.faq.slice(0, 100), product_id: productOnPage() });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("toggle", onToggle, true);
    return () => { document.removeEventListener("click", onClick, true); document.removeEventListener("toggle", onToggle, true); };
  }, [id]);

  // How far down a product page people get: each section counts once per visit, when its top reaches the middle of the screen.
  useEffect(() => {
    if (!id) return;
    const main = document.querySelector<HTMLElement>("main[data-product]");
    if (!main) return;
    const sections = [...main.querySelectorAll<HTMLElement>(":scope > section[id]")];
    const seen = new Set<string>();
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const sectionId = (entry.target as HTMLElement).id;
        if (!entry.isIntersecting || seen.has(sectionId)) continue;
        seen.add(sectionId);
        const position = sections.findIndex((s) => s.id === sectionId) + 1;
        gaEvent("section_view", { section: sectionId, position, of: sections.length, product_id: main.dataset.product });
      }
    }, { rootMargin: "0px 0px -50% 0px" });
    sections.forEach((s) => watcher.observe(s));
    return () => watcher.disconnect();
  }, [id, path]);

  return null;
}
