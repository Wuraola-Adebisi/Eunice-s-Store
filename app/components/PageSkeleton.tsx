/** A calm placeholder in the shape of the page that is on its way, so a slow connection never shows a blank screen. */
export default function PageSkeleton({ kind }: { kind: "home" | "shop" | "product" }) {
  return (
    <div className={`skel skel-${kind}`} role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="skel-bar skel-top" />
      {kind === "product" ? (
        <div className="skel-product">
          <div className="skel-block skel-photo" />
          <div className="skel-lines">
            <div className="skel-bar skel-w40" /><div className="skel-bar skel-h1" /><div className="skel-bar skel-w90" /><div className="skel-bar skel-w70" />
            <div className="skel-bar skel-price" /><div className="skel-bar skel-button" />
          </div>
        </div>
      ) : (
        <>
          {kind === "home" && <div className="skel-hero"><div className="skel-bar skel-h1 skel-center" /><div className="skel-bar skel-h1 skel-center skel-w60" /><div className="skel-bar skel-button skel-center" /></div>}
          {kind === "shop" && <div className="skel-hero"><div className="skel-bar skel-h1 skel-w40" /><div className="skel-chips"><span /><span /><span /><span /></div></div>}
          <div className="skel-grid">{[0, 1, 2, 3].map((i) => <div key={i} className="skel-card"><div className="skel-block skel-photo" /><div className="skel-bar skel-w70" /><div className="skel-bar skel-w40" /></div>)}</div>
        </>
      )}
    </div>
  );
}
