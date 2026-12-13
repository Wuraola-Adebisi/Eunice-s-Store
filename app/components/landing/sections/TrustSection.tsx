import Image from "next/image";
import type { StoreSettings } from "../../../lib/settings";

/** The company behind the store and its CAC registration. Replace the sample name, RC number and certificate image in Admin > Settings before launch. */
export default function TrustSection({ cac, title }: { cac: StoreSettings["cac"]; title: string }) {
  return (
    <div className="lp-wrap">
      <div className="lp-verify">
        <figure className="lp-verify-cert">
          <Image src={cac.image} alt="Corporate Affairs Commission certificate of incorporation" width={600} height={780} unoptimized={cac.image.endsWith(".svg")} />
          <figcaption>Certificate of incorporation</figcaption>
        </figure>
        <div className="lp-verify-body">
          <h2 className="lp-h2">{title}</h2>
          <p className="lp-verify-name">{cac.businessName}</p>
          <p>Registered with the Corporate Affairs Commission of Nigeria. The certificate shown here carries the same name and RC number.</p>
          <p className="lp-verify-rc"><span>RC number</span>{cac.rcNumber}</p>
        </div>
      </div>
    </div>
  );
}
