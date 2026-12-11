import Image from "next/image";

/** Photos in staggered columns. Tile shapes repeat in a fixed pattern so the columns end unevenly, like a masonry wall. */
const SHAPES = ["tall", "square", "wide", "tall", "square", "tall"] as const;

export default function GalleryGrid({ images, alt }: { images: string[]; alt: string }) {
  return (
    <ul className="lp-masonry" aria-label="More photos">
      {images.map((src, i) => (
        <li key={src + i} className={`is-${SHAPES[i % SHAPES.length]}`}>
          <Image src={src} alt={`${alt}, photo ${i + 1}`} width={640} height={800} sizes="(max-width: 700px) 50vw, 33vw" />
        </li>
      ))}
    </ul>
  );
}
