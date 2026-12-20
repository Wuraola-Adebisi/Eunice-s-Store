/** One big line about how the buyer feels, on the brand colour. The highlighted words show in the accent colour. */
export default function StatementSection({ text, highlight }: { text: string; highlight?: string }) {
  const at = highlight ? text.indexOf(highlight) : -1;
  return (
    <div className="lp-wrap lp-statement">
      <p>
        {at < 0 ? text : <>{text.slice(0, at)}<span>{highlight}</span>{text.slice(at + highlight!.length)}</>}
      </p>
    </div>
  );
}
