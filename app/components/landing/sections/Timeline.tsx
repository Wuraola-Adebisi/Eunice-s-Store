"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; body: string };

/** Numbered steps joined by a line that fills as the section scrolls into view. Without motion, everything shows at once. */
export default function Timeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || node.getBoundingClientRect().top < window.innerHeight * 0.7) { setSeen(true); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); observer.disconnect(); } }, { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={ref} className={seen ? "lp-timeline is-in" : "lp-timeline"} style={{ ["--n" as string]: steps.length }}>
      {steps.map((step, i) => (
        <li key={step.title} style={{ ["--i" as string]: i }}>
          <span className="lp-timeline-dot">{i + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
