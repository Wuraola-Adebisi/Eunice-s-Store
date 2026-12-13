import SectionPhoto from "../SectionPhoto";
import HowToOrder from "./HowToOrder";

type Props = { title: string; steps: string; photo?: string; alt?: string };

/** How ordering works, step by step. Specifications now sit in the close-up section near the top. */
export default function KnowSection({ title, steps, photo, alt = "" }: Props) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <div className={photo ? "lp-know is-photo" : "lp-know is-single"}>
        {photo && <SectionPhoto src={photo} alt={alt} />}
        <article className="lp-know-card">
          <HowToOrder steps={steps} />
        </article>
      </div>
    </div>
  );
}
