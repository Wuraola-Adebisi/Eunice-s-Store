/** Small shared illustrations: stars, sparkles, stickers and product art. They use the page colours through CSS variables. */

export function Stars({ rating }: { rating: number }) {
  return <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>{"★★★★★".slice(0, Math.round(rating))}<span aria-hidden="true">{"★★★★★".slice(Math.round(rating))}</span></span>;
}

/* Doodles and stickers. They take their colours from the section they sit in. */

export function Sparkle({ size = 28, className = "" }: { size?: number; className?: string }) {
  return <svg className={`doodle ${className}`} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2c1.6 10 8 16.4 18 18-10 1.6-16.4 8-18 18-1.6-10-8-16.4-18-18C12 18.4 18.4 12 20 2z" fill="currentColor" /></svg>;
}

export function Swoosh({ className = "" }: { className?: string }) {
  return <svg className={`doodle swoosh ${className}`} viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path d="M4 52C60 8 120 8 170 34s90 22 126-24" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" /></svg>;
}

export function Sticker({ text, className = "" }: { text: string; className?: string }) {
  const [a, ...rest] = text.split(" ");
  return (
    <span className={`sticker ${className}`} aria-hidden="true"><span>{a}</span>{rest.length > 0 && <span>{rest.join(" ")}</span>}</span>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Simple line drawings, one per product type. */
export function ProductArt({ kind, className = "" }: { kind: "cushion" | "shoe" | "mule" | "lamp"; className?: string }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 200 200" role="img" aria-label={`${kind} drawing`}>
      {kind === "cushion" && (<g {...stroke}><path d="M28 58c48-18 96-18 144 0 10 28 10 56 0 84-48 18-96 18-144 0-10-28-10-56 0-84z" fill="var(--art-fill)" /><path d="M66 48v104M100 44v112M134 48v104" /><path d="M28 58l-8-10M172 58l8-10M28 142l-8 10M172 142l8 10" /></g>)}
      {kind === "shoe" && (<g {...stroke}><path d="M22 128v-26c34-4 52-18 62-40l14-6c8 20 28 34 56 40 18 4 24 14 24 30v2z" fill="var(--art-fill)" /><path d="M22 128h156v18c0 6-4 10-10 10H32c-6 0-10-4-10-10z" /><path d="M62 94l16 10M80 82l16 10M116 106l14 6" /></g>)}
      {kind === "mule" && (<g {...stroke}><path d="M24 120c2-34 26-48 60-50h40c34 2 52 20 54 50z" fill="var(--art-fill)" /><path d="M24 120h154v14c0 8-4 12-12 12H36c-8 0-12-4-12-12z" /><path d="M44 146v8M70 146v8M96 146v8M122 146v8M148 146v8" /></g>)}
      {kind === "lamp" && (<g {...stroke}><path d="M58 98c0-34 18-58 42-58s42 24 42 58z" fill="var(--art-fill)" /><path d="M100 98v42" /><path d="M72 140h56l8 22H64z" /><path d="M100 18v8M44 52l6 6M156 52l-6 6" /></g>)}
    </svg>
  );
}

/** The right illustration for an offer. */
