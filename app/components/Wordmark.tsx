import { wordmarkPaths } from "../lib/brand-paths";

/** The store's logo. "inline" suits headers, "stacked" suits large spaces. The name follows the text colour; the accent follows --wm-accent. */
export default function Wordmark({ variant = "inline" }: { variant?: "inline" | "stacked" }) {
  const p = wordmarkPaths[variant];
  return (
    <svg className={`wm wm-${variant}`} viewBox={`0 0 ${p.w} ${p.h}`} aria-hidden="true" focusable="false">
      <path fill="currentColor" d={p.name} />
      <path fill="var(--wm-accent, #1749b8)" d={p.apostrophe} />
      <path fill="var(--wm-accent, #1749b8)" d={p.store} />
    </svg>
  );
}
