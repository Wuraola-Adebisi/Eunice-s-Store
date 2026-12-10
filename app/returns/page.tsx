import Link from "next/link";
import SiteShell from "../components/SiteShell";
import { getSettings } from "../lib/cms";

export const metadata = { title: "Returns & refunds", description: "How returns, refunds and exchanges work at Eunice's Store, and why every order is paid online before delivery." };
export const dynamic = "force-dynamic";

export default async function ReturnsPage() {
  const settings = await getSettings();
  const days = settings.returnDays;
  const email = settings.supportEmail;
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">Returns and refunds</span>
          <h1>Returns & refunds.</h1>
          <p>What you can send back, how to do it, and how you get your money back.</p>
        </section>
        <section className="content-page legal-content">
          <div className="policy-glance" role="region" aria-label="Returns at a glance">
            <dl>
              <div><dt>Return window</dt><dd>{days} days from the day your order is delivered</dd></div>
              <div><dt>Condition</dt><dd>Unused, in the original packaging</dd></div>
              <div><dt>Refunds go to</dt><dd>The payment method you used</dd></div>
              <div><dt>Payment on delivery</dt><dd>Not offered. Every order is paid online first</dd></div>
            </dl>
          </div>

          <h2>How payment works</h2>
          <p>Every order is paid online at checkout, before we send it out. We do not offer payment on delivery. A rider or park agent will never collect money from you for your order, and you do not pay anything at your door or at the park.</p>
          <p>If anyone asks you for cash or a transfer when your order arrives, do not pay. Contact us straight away. Your 4-digit delivery code is not a payment. It only confirms that the order is being handed to you.</p>
          <p>Paying first is also what lets us give you a clear refund route. We know exactly what you paid, so a refund goes back the same way. See <Link href="/payments">Payment information</Link> for the checkout side.</p>

          <h2>Changed your mind</h2>
          <p>You can return an item within {days} days of delivery if you no longer want it. To be accepted, the item must be:</p>
          <ul>
            <li>unused and unworn, apart from trying it on indoors</li>
            <li>in its original packaging</li>
            <li>sent back with any free gift that came with the order</li>
          </ul>
          <p>For a change of mind, you cover the cost of sending the item back to us. Once we have received it and checked it, we refund the price of the item. Delivery you paid for is not refunded when the return is a change of mind.</p>

          <h2>Faulty, damaged or wrong item</h2>
          <p>If your order arrives damaged, faulty or not what you ordered, tell us as soon as you notice, and within the {days}-day window. Send photos of the item and the packaging. We will pay for the return delivery, and you can choose a replacement (when we have the item in stock) or a full refund, including the delivery you paid for.</p>

          <h2>How to return an item</h2>
          <ol>
            <li>Message us with your order number, the item, and the reason. {wa ? <>Use <a href={`https://wa.me/${wa}`} rel="noopener">WhatsApp</a> or email </> : <>Email </>}<a href={`mailto:${email}`}>{email}</a>.</li>
            <li>We reply with where to send the item and how to package it.</li>
            <li>Send it back, and keep your proof of posting or hand-over.</li>
            <li>We check the item when it reaches us and confirm the result by email.</li>
            <li>If the return is accepted, we start your refund.</li>
          </ol>
          <p>Please do not send an item back before we have replied, because we cannot trace it without the instructions.</p>

          <h2>When you get your money back</h2>
          <p>Refunds go back to the payment method you used at checkout. Where that is not possible, we will agree another way with you. We start the refund once we have checked the returned item. After that, your bank or card provider decides how long it takes to show in your account, and this can take several working days.</p>
          <p>If a refund has not reached you after that, send us your order number and payment reference and we will follow it up.</p>

          <h2>Exchanges</h2>
          <p>If you ordered the wrong size or style, ask us before you send anything back. Where we have the item you want in stock, we swap it. Where we do not, we refund you instead.</p>

          <h2>Cancelling an order</h2>
          <p>If your order has not been sent out yet, contact us and we will cancel it and refund you. Once it has been sent, the return rules above apply.</p>

          <h2>What we cannot take back</h2>
          <p>We cannot accept items that have been used, worn outside, washed, damaged after delivery, or returned without their packaging. We tell you the reason if we decline a return, and the item is sent back to you on request.</p>

          <h2>Your rights</h2>
          <p>This policy does not take away your rights under consumer protection law, including the Federal Competition and Consumer Protection Act 2018, for items that are faulty, unsafe or not as described.</p>

          <h2>Contact</h2>
          <p>For anything about a return or refund, email <a href={`mailto:${email}`}>{email}</a>{wa ? <> or message us on <a href={`https://wa.me/${wa}`} rel="noopener">WhatsApp</a></> : null}.</p>
        </section>
      </main>
    </SiteShell>
  );
}
