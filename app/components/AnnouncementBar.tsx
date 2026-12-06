"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useStoreData } from "./StoreData";
import { offersOf } from "../lib/offers";

export default function AnnouncementBar() {
  const { products } = useStoreData();
  const messages = useMemo(() => {
    const list: { text: string; href: string; cta: string }[] = [];
    for (const product of products) {
      const offer = offersOf(product, product.gift?.name)[0];
      if (offer) list.push({ text: `${product.name}: ${offer.short}`, href: `/shop/${product.id}`, cta: "See it" });
    }
    if (!list.length) list.push({ text: "Park pickup or home delivery across Nigeria", href: "/shipping", cta: "Delivery details" });
    return list;
  }, [products]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % messages.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, messages.length]);

  const step = (direction: number) => setIndex((current) => (current + direction + messages.length) % messages.length);
  const message = messages[index % messages.length];

  return (
    <div className="announcement" role="region" aria-roledescription="carousel" aria-label="Store announcements" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <button type="button" className="announcement-step" aria-label="Previous announcement" onClick={() => step(-1)}><ChevronLeft size={16} aria-hidden="true" /></button>
      <p aria-live="polite" key={index}>
        <span>{message.text}</span>
        <Link href={message.href}>{message.cta}</Link>
      </p>
      <button type="button" className="announcement-step" aria-label="Next announcement" onClick={() => step(1)}><ChevronRight size={16} aria-hidden="true" /></button>
    </div>
  );
}
