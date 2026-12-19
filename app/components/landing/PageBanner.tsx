/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import SectionVideo from "./SectionVideo";
import type { PageBanner as Banner } from "../../lib/landing-content";
import { isGif, isVideo, videoPoster } from "../../lib/video";
import { loaderFor } from "../../lib/cloudinary-loader";

function Media({ src, alt, className }: { src: string; alt: string; className: string }) {
  if (isVideo(src)) return <SectionVideo src={src} poster={videoPoster(src, 1600)} label={alt} className={className} />;
  if (isGif(src)) return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" />;
  // Width and height only set the starting shape. The browser uses the graphic's real shape once it loads, so nothing is cropped.
  return <Image className={className} src={src} alt={alt} width={1600} height={900} sizes="(max-width: 1180px) 96vw, 1120px" quality={90} loader={loaderFor(src)} />;
}

/** A designed graphic or video shown full width and whole, with an optional tall version for phones. */
export default function PageBanner({ banner, fallbackAlt }: { banner: Banner; fallbackAlt: string }) {
  const alt = banner.alt?.trim() || fallbackAlt;
  const phone = banner.phoneSrc?.trim();
  const inner = (
    <>
      <Media src={banner.src} alt={alt} className={phone ? "pb-media is-desk" : "pb-media"} />
      {phone && <Media src={phone} alt={alt} className="pb-media is-phone" />}
    </>
  );
  return (
    <div className="lp-wrap">
      <figure className="pb-frame">
        {banner.link === "buy" ? <a href="#buy" className="pb-link" data-track="banner_click" data-track-label={banner.after} aria-label={`${alt}. Go to the order form`}>{inner}</a> : inner}
      </figure>
    </div>
  );
}
