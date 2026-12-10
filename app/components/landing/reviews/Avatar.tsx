import Image from "next/image";

const tones = ["#1749b8", "#0b2868", "#2f7d4f", "#b4532a", "#7a4cc2", "#1f7a7a"];

/** A round picture when there is one, otherwise initials in a coloured circle. The colour comes from the name, so it stays the same. */
export default function Avatar({ name, src }: { name: string; src?: string }) {
  if (src) return <span className="rv-avatar rv-avatar-img" aria-hidden="true"><Image src={src} alt="" fill sizes="42px" /></span>;
  const initials = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const tone = tones[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length];
  return <span className="rv-avatar" style={{ background: tone }} aria-hidden="true">{initials}</span>;
}
