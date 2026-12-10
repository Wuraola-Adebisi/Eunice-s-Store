const tones = ["#1749b8", "#0b2868", "#2f7d4f", "#b4532a", "#7a4cc2", "#1f7a7a"];

/** Initials in a coloured circle. The colour comes from the name, so it stays the same. */
export default function Avatar({ name }: { name: string }) {
  const initials = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const tone = tones[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length];
  return <span className="rv-avatar" style={{ background: tone }} aria-hidden="true">{initials}</span>;
}
