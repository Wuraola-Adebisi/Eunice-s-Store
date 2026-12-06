/** A small burst of lime, blue and white pieces from an element. Skipped when the visitor prefers reduced motion. */
export function burst(origin: HTMLElement | null) {
  if (!origin || typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = origin.getBoundingClientRect();
  const colours = ["#e3f56b", "#1749b8", "#ffffff", "#0b2868"];
  for (let i = 0; i < 14; i++) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const distance = 50 + Math.random() * 60;
    piece.className = "confetti";
    piece.style.cssText = `left:${rect.left + rect.width / 2}px;top:${rect.top + rect.height / 2}px;background:${colours[i % colours.length]};--x:${Math.cos(angle) * distance}px;--y:${Math.sin(angle) * distance - 20}px;--r:${Math.random() * 360}deg`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 800);
  }
}
