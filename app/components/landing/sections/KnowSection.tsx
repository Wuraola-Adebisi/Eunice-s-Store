import SectionPhoto, { type SectionPicture } from "../SectionPhoto";
import HowToOrder from "./HowToOrder";

type Props = { title: string; steps: string; media?: SectionPicture };

/** How ordering works, step by step. Specifications now sit in the close-up section near the top. */
export default function KnowSection({ title, steps, media }: Props) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <div className={media ? "lp-know is-photo" : "lp-know is-single"}>
        {media && <SectionPhoto {...media} />}
        <article className="lp-know-card">
          <HowToOrder steps={steps} />
        </article>
      </div>
    </div>
  );
}
