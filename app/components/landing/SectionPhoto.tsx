/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import FitImage from "../FitImage";
import SectionVideo from "./SectionVideo";
import { isGif, isVideo, videoPoster } from "../../lib/video";
import { loaderFor } from "../../lib/cloudinary-loader";

type Props = {
  src: string; alt: string; shape?: "tall" | "square" | "wide" | "round"; className?: string;
  /** "fill" crops to the frame. "whole" keeps the picture's own shape so designed graphics with words are never cut. */
  fit?: "fill" | "whole";
  /** True when no picture was chosen in admin and the section borrowed a product photo. Phones skip these, so the same photo is not shown again and again. */
  auto?: boolean;
};

const SIZES = "(max-width: 860px) 92vw, 40vw";

/** The picture beside a section's text: a photo, an animated GIF or a short silent video. */
export default function SectionPhoto({ src, alt, shape = "tall", className = "", fit = "fill", auto = false }: Props) {
  const whole = fit === "whole";
  const classes = ["sp-photo", whole ? "is-whole" : `is-${shape}`, whole && shape === "round" ? "is-small" : "", auto ? "is-auto" : "", className].filter(Boolean).join(" ");
  let media;
  if (isVideo(src)) {
    media = <SectionVideo src={src} poster={videoPoster(src, 900)} label={alt} className="sp-media" />;
  } else if (isGif(src)) {
    media = <img className="sp-media" src={src} alt={alt} loading="lazy" decoding="async" />;
  } else if (whole) {
    // Width and height only set the starting shape. The browser switches to the graphic's real shape once it loads.
    media = <Image className="sp-media" src={src} alt={alt} width={1600} height={2000} sizes={SIZES} quality={90} loader={loaderFor(src)} />;
  } else {
    return <figure className={classes}><FitImage src={src} alt={alt} sizes={SIZES} /></figure>;
  }
  return <figure className={classes}>{media}</figure>;
}

/** What a section is handed to show beside its text. */
export type SectionPicture = { src: string; alt: string; fit: "fill" | "whole"; auto?: boolean };
