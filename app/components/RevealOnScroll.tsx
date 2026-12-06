"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const TARGETS = [
  ".spot-media", ".spot-card", ".lp-benefits li", ".lp-offers li", ".lp-delivery-card", ".lp-steps li", ".lp-photo", ".lp-copy",
  ".lp-cert", ".lp-reviews li", ".lp-specs", ".lp-faq details", ".home-offer-grid li", ".home-cert > *", ".brand-story > *",
  ".section-heading", ".product-card", ".lp-h2", ".lp-final > *", ".category-tile", ".newsletter-section > *", ".faq-preview > *",
].join(",");

/** Fades sections in as they scroll into view. Elements already on screen are left alone, and motion is skipped for people who ask for less. */
export default function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) { const el = entry.target as HTMLElement; el.classList.add("is-in"); observer.unobserve(el); window.setTimeout(() => { el.classList.remove("reveal", "is-in"); el.style.removeProperty("--d"); }, 1400); }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    nodes.forEach((node, i) => {
      if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const siblings = node.parentElement ? Array.from(node.parentElement.children).indexOf(node) : i;
      node.style.setProperty("--d", `${Math.min(siblings, 5) * 70}ms`);
      node.classList.add("reveal");
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
