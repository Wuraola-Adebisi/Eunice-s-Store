/** Small illustrations for the offer and delivery sections. They use the page colours through CSS variables. */
import { PriceText } from "../Price";

export function Burst({ top, big, bottom }: { top: string; big: string; bottom?: string }) {
  const points = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * Math.PI) / 12;
    const radius = i % 2 === 0 ? 96 : 80;
    return `${100 + radius * Math.sin(angle)},${100 - radius * Math.cos(angle)}`;
  }).join(" ");
  return (
    <svg className="gfx gfx-burst" viewBox="0 0 200 200" role="img" aria-label={`${top} ${big} ${bottom ?? ""}`}>
      <polygon points={points} fill="var(--gfx-fill)" />
      <circle cx="100" cy="100" r="66" fill="none" stroke="var(--gfx-ink)" strokeWidth="2" strokeDasharray="4 5" />
      <text x="100" y="78" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--gfx-ink)" letterSpacing="2">{top}</text>
      <text x="100" y="116" textAnchor="middle" fontSize="40" fontWeight="900" fill="var(--gfx-ink)" letterSpacing="-1">{big}</text>
      {bottom && <text x="100" y="142" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--gfx-ink)" letterSpacing="1"><PriceText text={bottom} /></text>}
    </svg>
  );
}

export function TruckArt() {
  return (
    <svg className="gfx" viewBox="0 0 200 200" role="img" aria-label="Free delivery truck">
      <circle cx="100" cy="100" r="92" fill="var(--gfx-fill)" />
      <g transform="translate(24 60)" stroke="var(--gfx-ink)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <rect x="6" y="14" width="86" height="58" rx="6" fill="var(--gfx-card)" />
        <path d="M92 32h38l24 24v16H92z" fill="var(--gfx-card)" />
        <path d="M104 40h20l14 14h-34z" fill="var(--gfx-fill)" />
        <circle cx="38" cy="78" r="12" fill="var(--gfx-card)" />
        <circle cx="122" cy="78" r="12" fill="var(--gfx-card)" />
        <path d="M-6 30h-6M-6 44h-14M-6 58h-8" />
      </g>
      <text x="100" y="52" textAnchor="middle" fontSize="19" fontWeight="900" fill="var(--gfx-ink)" letterSpacing="2">FREE</text>
    </svg>
  );
}

export function GiftArt() {
  return (
    <svg className="gfx" viewBox="0 0 200 200" role="img" aria-label="Free gift box">
      <circle cx="100" cy="100" r="92" fill="var(--gfx-fill)" />
      <g stroke="var(--gfx-ink)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <rect x="50" y="86" width="100" height="70" rx="6" fill="var(--gfx-card)" />
        <rect x="42" y="64" width="116" height="28" rx="6" fill="var(--gfx-card)" />
        <path d="M100 64v92" />
        <path d="M100 64c-10-24-38-24-34-6 2 8 20 6 34 6zM100 64c10-24 38-24 34-6-2 8-20 6-34 6z" fill="var(--gfx-fill)" />
      </g>
    </svg>
  );
}

export function PinCard({ digits = ["4", "2", "7", "1"] }: { digits?: string[] }) {
  return (
    <svg className="gfx gfx-pin" viewBox="0 0 320 180" role="img" aria-label="A 4-digit delivery code">
      <rect x="6" y="6" width="308" height="168" rx="22" fill="var(--gfx-card)" stroke="var(--gfx-ink)" strokeWidth="4" />
      <text x="28" y="44" fontSize="14" fontWeight="800" fill="var(--gfx-ink)" letterSpacing="3">DELIVERY CODE</text>
      {digits.map((digit, index) => (
        <g key={index} transform={`translate(${28 + index * 68} 64)`}>
          <rect width="56" height="72" rx="12" fill="var(--gfx-fill)" stroke="var(--gfx-ink)" strokeWidth="3" />
          <text x="28" y="52" textAnchor="middle" fontSize="42" fontWeight="900" fill="var(--gfx-ink)">{digit}</text>
        </g>
      ))}
      <text x="28" y="160" fontSize="12" fontWeight="600" fill="var(--gfx-ink)" opacity=".7">Only when it is in your hands</text>
    </svg>
  );
}

export function ParkArt() {
  return (
    <svg className="gfx" viewBox="0 0 200 140" role="img" aria-label="A motor park">
      <rect x="0" y="116" width="200" height="8" rx="4" fill="var(--gfx-ink)" />
      <g stroke="var(--gfx-ink)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="var(--gfx-card)">
        <rect x="20" y="52" width="124" height="52" rx="10" />
        <path d="M144 70h24l14 18v16h-38z" />
        <rect x="32" y="62" width="22" height="18" rx="3" fill="var(--gfx-fill)" />
        <rect x="62" y="62" width="22" height="18" rx="3" fill="var(--gfx-fill)" />
        <rect x="92" y="62" width="22" height="18" rx="3" fill="var(--gfx-fill)" />
        <circle cx="52" cy="108" r="11" fill="var(--gfx-ink)" /><circle cx="140" cy="108" r="11" fill="var(--gfx-ink)" />
      </g>
    </svg>
  );
}

export function HomeArt() {
  return (
    <svg className="gfx" viewBox="0 0 200 140" role="img" aria-label="A house">
      <rect x="0" y="116" width="200" height="8" rx="4" fill="var(--gfx-ink)" />
      <g stroke="var(--gfx-ink)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="var(--gfx-card)">
        <path d="M30 64 100 12l70 52v52H30z" />
        <rect x="84" y="76" width="32" height="40" rx="4" fill="var(--gfx-fill)" />
        <rect x="44" y="76" width="24" height="22" rx="3" fill="var(--gfx-fill)" />
        <rect x="132" y="76" width="24" height="22" rx="3" fill="var(--gfx-fill)" />
      </g>
    </svg>
  );
}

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

export function Squiggle({ className = "" }: { className?: string }) {
  return <svg className={`doodle ${className}`} viewBox="0 0 120 24" aria-hidden="true"><path d="M3 12c8-14 14 14 22 0s14 14 22 0 14 14 22 0 14 14 22 0 14 14 26 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg>;
}

export function ArrowDoodle({ className = "" }: { className?: string }) {
  return <svg className={`doodle ${className}`} viewBox="0 0 110 80" aria-hidden="true"><path d="M6 12C40 6 78 20 94 62" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /><path d="M72 58l22 8 6-24" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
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
export function OfferArt({ kind, units, amount }: { kind: "free-unit" | "delivery" | "gift" | "bundle"; units: number; amount?: string }) {
  if (kind === "bundle") return <Burst top={`BUY ${units}`} big="SAVE" bottom={amount} />;
  if (kind === "free-unit") return <Burst top={`BUY ${units - 1}`} big="GET 1" bottom="FREE" />;
  if (kind === "delivery") return <TruckArt />;
  return <GiftArt />;
}
