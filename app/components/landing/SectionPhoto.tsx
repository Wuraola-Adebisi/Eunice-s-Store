import FitImage from "../FitImage";

/** A product photo that sits beside a section's text, so every part of the page has something to look at. */
export default function SectionPhoto({ src, alt, shape = "tall", className = "" }: { src: string; alt: string; shape?: "tall" | "square" | "wide" | "round"; className?: string }) {
  return (
    <figure className={`sp-photo is-${shape} ${className}`.trim()}>
      <FitImage src={src} alt={alt} sizes="(max-width: 860px) 92vw, 40vw" />
    </figure>
  );
}
