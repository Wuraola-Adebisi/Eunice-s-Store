"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useStoreData, useText } from "./StoreData";
import { offersOf } from "../lib/offers";
import { PriceText } from "./Price";
import { giftLabel } from "../lib/gift";

export default function AnnouncementBar() {
  const { products } = useStoreData();
  const pathname = usePathname();
  const { settings } = useStoreData();
  const text = useText();
  const messages = useMemo(() => {
    const list: { text: string; href: string; cta: string }[] = [{ text: text(settings.freeDelivery ? "bar.free" : "bar.paid"), href: "/shipping", cta: text("bar.link") }];
    // A product page also mentions that product's own extra deal.
    const current = products.find((product) => pathname === `/shop/${product.id}`);
    if (current) for (const offer of offersOf(current, giftLabel(current.gift), settings.freeDelivery)) if (offer.kind !== "delivery") list.push({ text: `${current.name}: ${offer.short}`, href: "#buy", cta: "See it" });
    return list;
  }, [products, pathname, settings.freeDelivery, text]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || messages.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % messages.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, messages.length]);

  const step = (direction: number) => setIndex((current) => (current + direction + messages.length) % messages.length);
  const message = messages[index % messages.length];

  return (
    <div className="announcement" role="region" aria-roledescription="carousel" aria-label="Store announcements" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {messages.length > 1 && <button type="button" className="announcement-step" aria-label="Previous announcement" onClick={() => step(-1)}><ChevronLeft size={16} aria-hidden="true" /></button>}
      <p aria-live="polite" key={index}>
        <span><PriceText text={message.text}/></span>
        <Link href={message.href}>{message.cta}</Link>
      </p>
      {messages.length > 1 && <button type="button" className="announcement-step" aria-label="Next announcement" onClick={() => step(1)}><ChevronRight size={16} aria-hidden="true" /></button>}
    </div>
  );
}
