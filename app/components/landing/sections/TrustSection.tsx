import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { StoreSettings } from "../../../lib/settings";

const CAC_SEARCH = "https://search.cac.gov.ng/home";

/** The company behind the store, with a way to check it on the CAC register. Replace the sample name, RC number and certificate image in Admin > Settings before launch. */
export default function TrustSection({ cac }: { cac: StoreSettings["cac"] }) {
  return (
    <div className="lp-wrap">
      <div className="lp-verify">
        <figure className="lp-verify-cert">
          <Image src={cac.image} alt="Corporate Affairs Commission certificate of incorporation" width={600} height={780} unoptimized={cac.image.endsWith(".svg")} />
          <figcaption>Certificate of incorporation</figcaption>
        </figure>
        <div className="lp-verify-body">
          <p className="lp-verify-label">The company behind this store</p>
          <h2 className="lp-h2">{cac.businessName}</h2>
          <p>Registered with the Corporate Affairs Commission of Nigeria. Search the RC number on the public CAC register to confirm it before you pay.</p>
          <div className="lp-verify-row">
            <span className="lp-verify-rc"><small>RC number</small><strong>{cac.rcNumber}</strong></span>
            <a className="lp-verify-link" href={CAC_SEARCH} target="_blank" rel="noopener noreferrer">Search the CAC register <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
