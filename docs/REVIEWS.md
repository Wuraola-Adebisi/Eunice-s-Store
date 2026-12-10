# Collecting reviews

New reviews wait in Admin > Reviews until you approve them. Approved reviews show on the product page, in the rating summary and on product cards.

## Ways buyers can leave a review

1. **Email after delivery.** Sent automatically a few days after an order is marked delivered (set the number of days in Admin > Settings). Needs Resend and the cron job. The email has tap-to-rate stars that open the review form with that rating filled in.
2. **WhatsApp.** In Admin > Orders, press "Ask for a review on WhatsApp" on a delivered order. It copies a message with that buyer's private review link. Paste it into the chat.
3. **Order tracking page.** Once an order is delivered, the tracking result shows a "Review your order" button.
4. **Packaging card.** Print a small card with a QR code that points to `/review` on your live domain. The buyer enters the order number and email, then reviews. Make the QR code after the real domain is set.

## Rules we keep

- Every review comes from a buyer with a delivered order, one review per product per order.
- Low ratings are approved like any other. Do not hide honest reviews because they are low.
- The thank-you code (optional) is shown after any review, whatever the rating. Do not make it depend on stars.
- Placeholder reviews switch off by themselves once a product has a real one.

## Setup

Run the new migration on the live database once: `npm run db:migrate:remote`, then deploy.
