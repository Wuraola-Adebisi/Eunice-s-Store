import Image from "next/image";
import type { ProductRecord } from "../../../lib/cms";

/** The product's own spec rows, then its choices (sizes, colours) so buyers see every option in one place. */
export function specRows(product: ProductRecord): [string, string][] {
  const { landing } = product;
  return [
    ...(landing.specs ?? []).filter(([label, value]) => label.trim() && value.trim()),
    ...landing.options.map((option) => [option.name, option.values.join(", ")] as [string, string]),
  ];
}

/**
 * The close-up section, right under the buy box: the main photo with its details labelled around it,
 * the other photos in an even row, then the specifications.
 */
export default function UpCloseSection({ product }: { product: ProductRecord }) {
  const { callouts } = product.landing;
  const items = (callouts?.items ?? []).filter((item) => item.title.trim());
  const half = Math.ceil(items.length / 2);
  const photos = (product.galleryImages ?? []).slice(0, 4);
  const specs = specRows(product);
  const number = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{callouts?.title?.trim() || "See it up close"}</h2>
      {callouts?.subtitle?.trim() && <p className="lp-center lp-lead">{callouts.subtitle}</p>}

      {items.length > 0 && (
        <div className="uc-board">
          <ol className="uc-side is-left">
            {items.slice(0, half).map((item, i) => (
              <li key={item.title}><span className="uc-num">{number(i)}</span><strong>{item.title}</strong><span>{item.body}</span></li>
            ))}
          </ol>
          <figure className="uc-photo">
            <Image src={product.image} alt={product.imageAlt} width={900} height={900} sizes="(max-width: 860px) 90vw, 440px" />
          </figure>
          <ol className="uc-side is-right" start={half + 1}>
            {items.slice(half).map((item, i) => (
              <li key={item.title}><span className="uc-num">{number(half + i)}</span><strong>{item.title}</strong><span>{item.body}</span></li>
            ))}
          </ol>
        </div>
      )}

      {photos.length > 0 && (
        <ul className="uc-strip" aria-label="More photos" style={{ "--uc-cols": photos.length } as React.CSSProperties}>
          {photos.map((src, i) => (
            <li key={src + i}><Image src={src} alt={`${product.imageAlt}, photo ${i + 2}`} width={600} height={750} sizes="(max-width: 700px) 70vw, 25vw" /></li>
          ))}
        </ul>
      )}

      {specs.length > 0 && (
        <div className="uc-specs">
          <h3>Specifications</h3>
          <dl>{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      )}
    </div>
  );
}
