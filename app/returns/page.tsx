import SiteShell from "../components/SiteShell";

export const metadata = { title: "Returns and refunds", description: "How to request help with an order from Eunice's Store." };

export default function ReturnsPage() {
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">The aftercare</span><h1>RETURNS.</h1><p>If something is not right, tell us. We will explain the next steps clearly and handle requests fairly.</p></section>
    <section className="content-page legal-content">
      <p className="legal-updated">Draft for launch review · Last updated 1 December 2026</p>
      <p><strong>Current status:</strong> Checkout is not open. Complete the Store&apos;s contact details, return address, operational process and refund method before accepting orders.</p>
      <h2>1. Your consumer rights</h2><p>This policy does not remove rights provided by Nigerian consumer-protection law. The Federal Competition and Consumer Protection Act 2018 provides consumer protections concerning goods eligible for return, including goods that are defective, unsafe, not as described or otherwise fail applicable requirements. Any exclusions must be lawful, specific and clearly disclosed before purchase.</p>
      <h2>2. Contact us first</h2><p>To request a return, exchange or refund, contact [customer support email] with your order number, the item concerned and a short explanation. For damage or an incorrect item, include photographs where possible. We will acknowledge the request and explain whether and how the item should be returned.</p>
      <h2>3. Change of mind</h2><p>The Store&apos;s final change-of-mind window and any product-specific conditions must be stated here before checkout opens. Conditions will be reasonable, clearly disclosed and subject to statutory rights. A change-of-mind condition does not remove remedies for defective, unsafe or misdescribed goods.</p>
      <h2>4. Condition and packaging</h2><p>Where a return is requested because you have changed your mind and the law permits reasonable condition requirements, items should be returned unused, in their original condition and with included parts and packaging. This does not take away remedies for faults or errors that are the Store&apos;s responsibility.</p>
      <h2>5. Return delivery costs</h2><p>The final policy will state who pays return delivery in each situation. Where an item is faulty, incorrect or not as described, return charges will not be used to defeat a customer&apos;s legal remedy. Any customer-paid return cost for another eligible return will be disclosed before purchase.</p>
      <h2>6. Refunds and exchanges</h2><p>Where a refund is due, we will confirm the amount and arrange it through the original payment method where practicable, or another method agreed with the customer. The final operational policy will state the processing timeframe. Any statutory refund deadline takes priority over a longer estimate. Exchanges are subject to stock availability and customer agreement.</p>
      <h2>7. Incorrect or damaged orders</h2><p>Please notify us promptly after discovering a problem. We may ask for photographs or other reasonable information to investigate, but this should not create an unreasonable barrier to a valid consumer claim.</p>
      <h2>8. Contact</h2><p>Returns contact: [customer support email]. Return address: [verified returns address]. These details and a tested refund workflow are required before sales begin.</p>
    </section>
  </main></SiteShell>;
}
