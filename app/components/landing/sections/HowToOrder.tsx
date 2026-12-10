/** The ordering steps, one per line of site text in the form "title | sentence". */
export default function HowToOrder({ steps }: { steps: string }) {
  const rows = steps.split("\n").map((line) => line.split("|").map((part) => part.trim())).filter(([title]) => title);
  return (
    <ol className="lp-know-steps">
      {rows.map(([title, ...rest], i) => <li key={title}><span>{i + 1}</span><div><strong>{title}</strong>{rest.length > 0 && <p>{rest.join(" | ")}</p>}</div></li>)}
    </ol>
  );
}
