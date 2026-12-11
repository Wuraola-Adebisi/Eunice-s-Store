import Image from "next/image";
import type { StoreSettings } from "../../../lib/settings";

/** The company behind the store and its CAC registration. Replace the sample name, RC number and certificate image in Admin > Settings before launch. */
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
          <p>Registered with the Corporate Affairs Commission of Nigeria. The certificate shown here carries the same name and RC number.</p>
          <p className="lp-verify-rc"><span>RC number</span>{cac.rcNumber}</p>
        </div>
      </div>
    </div>
  );
}
