import Image from "next/image";
import { getSettings } from "../lib/cms";

export default async function CertificateSection() {
  const settings = await getSettings();
  return (
    <section className="home-cert" aria-labelledby="cert-heading">
      <div>
        <h2 id="cert-heading">Shop with confidence</h2>
        <p>We are a registered Nigerian business. Our certificate is below so you know who you are buying from.</p>
        <p><strong>{settings.cac.businessName}</strong><br />RC number: {settings.cac.rcNumber}</p>
      </div>
      <div className="home-cert-img"><Image src={settings.cac.image} alt="Corporate Affairs Commission certificate" width={600} height={780} unoptimized={settings.cac.image.endsWith(".svg")} /></div>
    </section>
  );
}
