import SiteShell from "../components/SiteShell";

export const metadata = { title: "Privacy policy", description: "How Eunice's Store handles personal information." };

export default function PrivacyPage() {
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">Your information</span><h1>Privacy.</h1><p>We collect as little as we reasonably can, explain why we need it and handle it with care.</p></section>
    <section className="content-page legal-content">
      <p className="legal-updated">Store information · Last updated 1 December 2026</p>
      <p>Eunice&apos;s Store is presented here as a small online retail business based in Ibadan, Oyo State, Nigeria. The trading name and contact details on this page are provisional store details for this website build.</p>
      <h2>1. Who is responsible?</h2>
      <p>The data controller is <strong>Eunice&apos;s Store</strong>, operating from Ibadan, Oyo State, Nigeria (“we”, “us” or “the Store”). Privacy requests: <strong>hello@eunicestore.com</strong>.</p>
      <h2>2. Information we may collect</h2>
      <ul><li>Contact and delivery details you provide, including name, email, telephone number and delivery address.</li><li>Order and transaction details, such as order references, items, payment status and customer-service correspondence. Full card details should be handled by the payment provider, not stored by the Store.</li><li>Technical information such as IP address, browser type, pages visited and diagnostic logs supplied by hosting or security providers.</li><li>Information you choose to send through our social media accounts.</li></ul>
      <p>The current catalogue and cart use sample product information and browser local storage. Checkout and customer accounts are not enabled, and this website does not currently ask visitors to submit payment details.</p>
      <h2>3. Why we use information</h2>
      <p>When sales open, information may be used to respond to enquiries, process and deliver orders, manage returns, prevent fraud, maintain legally required records, improve the website and send marketing messages where permitted. We will not use order information for unrelated marketing without an appropriate lawful basis.</p>
      <h2>4. Lawful grounds</h2>
      <p>Depending on the activity, processing may be necessary to take steps requested before a contract or perform a contract, comply with a legal obligation, protect legitimate interests that do not override your rights, or act on consent where consent is required. Where we rely on consent, you may withdraw it for future processing.</p>
      <h2>5. Service providers and international transfers</h2>
      <p>The website is hosted through Vercel and product imagery is delivered through Cloudinary. Links to Instagram and TikTok take you to those platforms, which process information under their own privacy notices. Payment processing, customer email marketing and analytics integrations are not currently active. If additional providers are introduced, this notice will be updated and any required safeguards for international transfers will be applied. We do not sell personal information.</p>
      <h2>6. Retention</h2>
      <p>We keep information only for as long as reasonably needed for the purpose collected, including order support, accounting, tax, dispute handling and legal obligations. Records no longer required will be securely deleted or anonymised for as long as the purpose or applicable legal requirements reasonably require.</p>
      <h2>7. Your rights</h2>
      <p>Subject to applicable law, you may request access to your personal information, correction, deletion, restriction or objection to certain processing, portability where applicable, and withdrawal of consent. You may also lodge a complaint with the Nigeria Data Protection Commission. We will verify requests proportionately and respond within the time required by law.</p>
      <h2>8. Cookies and local storage</h2>
      <p>The current cart stores selected product IDs and quantities in your browser&apos;s local storage so the cart remains available on that device. This is not a server-side customer account. If analytics, advertising or other non-essential cookies are introduced, this notice and any required consent controls will be updated before use.</p>
      <h2>9. Security and children</h2>
      <p>We use reasonable technical and organisational safeguards appropriate to the information handled, but no internet transmission or storage system can be guaranteed completely secure. The Store is intended for adults making purchases and does not knowingly seek to collect children&apos;s personal information.</p>
      <h2>10. Changes and contact</h2>
      <p>We may update this notice when the website or services change. The current version and effective date will appear here. For privacy requests, email <strong>hello@eunicestore.com</strong>.</p>
    </section>
  </main></SiteShell>;
}
