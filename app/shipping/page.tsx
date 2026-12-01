import SiteShell from "../components/SiteShell";

export const metadata = { title: "Shipping and delivery", description: "Delivery information for Eunice's Store." };

export default function ShippingPage() {
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">Delivery information</span><h1>SHIPPING.</h1><p>Delivery options and costs should be clear before you pay. Here is how we will communicate them.</p></section>
    <section className="content-page legal-content">
      <p className="legal-updated">Store information · Last updated 1 December 2026</p>
      <p><strong>Delivery base:</strong> Ibadan, Oyo State, Nigeria. The sample delivery areas and estimates below are planning details for the storefront and must be confirmed with the selected courier before paid orders begin.</p>
      <h2>1. Delivery locations</h2><p>The initial delivery areas are Ibadan, Lagos and other major cities in Nigeria, subject to courier coverage. For areas outside these locations, email us before ordering. International delivery is not currently offered.</p>
      <h2>2. Delivery fees and estimates</h2><p>For planning purposes, allow 1–3 business days within Ibadan and 3–7 business days for other covered Nigerian cities after dispatch. Delivery fees will be confirmed with the customer before payment based on destination and parcel size. No delivery fee should be collected until the amount has been agreed.</p>
      <h2>3. Dispatch and tracking</h2><p>Customers should receive dispatch confirmation through the contact channel supplied at checkout. Where tracking is available, we will share the tracking reference and carrier details. Customers should provide a complete address and reachable telephone number.</p>
      <h2>4. Delays and failed delivery</h2><p>If a delivery is materially delayed, we will provide an update and explain the available next steps. If delivery fails because an address is incomplete or the recipient cannot be reached, we will contact the customer to arrange redelivery or another reasonable resolution. Any additional redelivery fee must be disclosed before it is charged.</p>
      <h2>5. International orders</h2><p>Customs duties, import taxes and clearance charges may apply under the destination country&apos;s rules. Before international checkout is enabled, the Store will state whether these charges are included or payable by the recipient. Customs processing may affect delivery estimates.</p>
      <h2>6. Missing, damaged or incorrect parcels</h2><p>Contact us as soon as reasonably possible if a parcel is missing, damaged or contains the wrong item. Keep the packaging and take photographs where practical. We will investigate with the carrier and arrange the remedy required by the Returns Policy and applicable law.</p>
      <h2>7. Contact</h2><p>Delivery support: hello@eunicestore.com. Include your order reference and delivery address when contacting us.</p>
    </section>
  </main></SiteShell>;
}
