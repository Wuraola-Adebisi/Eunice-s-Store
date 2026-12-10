import Image from "next/image";
import type { ProductRecord } from "../../../lib/cms";
import { ProductArt } from "../Graphics";

export default function StorySection({ product, fallbackImage }: { product: ProductRecord; fallbackImage: string }) {
  const { story, art } = product.landing;
  return (
    <div className="lp-wrap lp-split">
      <div className="lp-copy">
        <ProductArt kind={art} className="lp-art" />
        <h2 className="lp-h2">{story.title}</h2>
        <p>{story.body}</p>
      </div>
      <div className="lp-photo"><Image src={story.image ?? fallbackImage} alt={product.imageAlt} fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
    </div>
  );
}
