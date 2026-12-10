import Image from "next/image";

/** The product photo repeated and stacked, one tile per unit in the pack. */
export default function PackArt({ image, count, alt }: { image: string; count: number; alt: string }) {
  const shown = Math.min(count, 3);
  return (
    <span className="pack-art" data-count={shown} aria-hidden="true">
      {Array.from({ length: shown }, (_, i) => <Image key={i} src={image} alt="" width={96} height={96} sizes="64px" style={{ ["--i" as string]: i }} data-alt={alt} />)}
      {count > 3 && <i>+{count - 3}</i>}
    </span>
  );
}
