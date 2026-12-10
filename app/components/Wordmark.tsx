/** The store's logo: a heavy name followed by "Store" on a tilted lime tag, the same highlight used in the headlines. */
export default function Wordmark({ size = "md" }: { size?: "md" | "xl" }) {
  return (
    <span className={`wm wm-${size}`} aria-hidden="true">
      <span className="wm-name">Eunice&apos;s</span>
      <span className="wm-tag">Store</span>
    </span>
  );
}
