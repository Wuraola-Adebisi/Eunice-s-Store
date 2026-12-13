import HowToOrder from "./HowToOrder";

type Props = { title: string; order: string; steps: string };

/** How ordering works, step by step. Specifications now sit in the close-up section near the top. */
export default function KnowSection({ title, order, steps }: Props) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <div className="lp-know is-single">
        <article className="lp-know-card">
          <h3>{order}</h3>
          <HowToOrder steps={steps} />
        </article>
      </div>
    </div>
  );
}
