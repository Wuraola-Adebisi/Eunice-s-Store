import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import type { StoreSettings } from "../../../lib/settings";

/** Who you are buying from. Replace the sample name, RC number and certificate image in Admin > Settings before launch. */
export default function TrustSection({ cac }: { cac: StoreSettings["cac"] }) {
  return (
    <div className="lp-wrap lp-split lp-trust2">
      <div className="lp-copy">
        <span className="lp-pill"><ShieldCheck size={16} aria-hidden="true" /> Registered Nigerian business</span>
        <h2 className="lp-h2">Shop with confidence.</h2>
        <p>We are on record with the Corporate Affairs Commission. Here is our certificate, so you know exactly who you are buying from.</p>
        <dl className="lp-facts2">
          <div><dt>Registered name</dt><dd>{cac.businessName}</dd></div>
          <div><dt>RC number</dt><dd>{cac.rcNumber}</dd></div>
        </dl>
      </div>
      <div className="lp-cert2"><Image src={cac.image} alt="Corporate Affairs Commission certificate of incorporation" width={600} height={780} unoptimized={cac.image.endsWith(".svg")} /></div>
    </div>
  );
}
