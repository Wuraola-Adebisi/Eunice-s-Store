# Eunice's Store: launch checklist

Tick each box as you go. The order matters: the domain comes first because several later steps need the final web address.

## 1. Business and money (start these early, they take days)

- [ ] CAC registration done, with the certificate in hand
- [ ] Business bank account open in the registered business name
- [ ] Bachs account created and verification started (they will tell you what documents they need)
- [ ] Payout bank account added inside Bachs, so sales can reach you
- [ ] Phone number for customers, ideally a WhatsApp Business number

## 2. Domain

- [ ] Buy the domain (a .com or .com.ng that matches the store name)
- [ ] Add the domain to your Cloudflare account and point the domain's nameservers to Cloudflare (your registrar shows where to change them)
- [ ] Cloudflare dashboard > Workers & Pages > eunices-store > Settings > Domains & Routes > Add > Custom domain, and add the domain and the www version
- [ ] In `wrangler.jsonc`, set `NEXT_PUBLIC_SITE_URL` to the new address (https, no trailing slash), then `npm run cf:deploy`
- [ ] Cloudflare One > Access > Applications > your admin app: change the destinations from the workers.dev address to the new domain (`admin*` and `api/admin*`). Until you do, the new domain's admin is not protected
- [ ] Open `/admin` on the new domain in a private window and confirm it asks for login
- [ ] Open the old workers.dev address and confirm it still works or redirects

## 3. Payments with Bachs

- [ ] Sandbox test finished: order, payment, webhook, order shows as paid in admin
- [ ] Bachs account verified for live payments
- [ ] Live API key created, and `npx wrangler secret put BACHS_API_KEY` run with it
- [ ] `npx wrangler secret put BACHS_API_BASE_URL` changed to the live address Bachs gives you
- [ ] Webhook created in Bachs pointing at `https://YOUR-DOMAIN/api/payments/webhook`, with only "Checkout completed" and "Collection succeeded" ticked
- [ ] `npx wrangler secret put BACHS_WEBHOOK_SECRET` set to the secret Bachs shows for that webhook
- [ ] `STORE_CHECKOUT_ENABLED` set to `"true"` in `wrangler.jsonc`, then deploy
- [ ] One real order of a small amount placed with your own card, paid, and the order marked paid in admin
- [ ] That payment appears in Bachs and the payout reaches your bank account
- [ ] One refund tried, so you know how it works before a customer asks

## 4. Emails (Resend)

- [ ] Resend account created
- [ ] Your domain added in Resend and the DNS records it shows added in Cloudflare (this proves the emails really come from you and keeps them out of spam)
- [ ] API key created, then `npx wrangler secret put RESEND_API_KEY`
- [ ] Sender address set to something at your domain, such as orders@yourdomain
- [ ] A real mailbox for the support address (for example hello@yourdomain). Cloudflare Email Routing can forward it to your Gmail for free
- [ ] Support email in Admin > Settings matches that mailbox
- [ ] A test order confirmation email arrives, looks right, and does not land in spam
- [ ] An abandoned cart reminder tested once: add to cart, enter an email at checkout, leave, wait for the reminder
- [ ] `CRON_SECRET` is set (it already is if the cart job ran)

## 5. Content you must replace (everything marked as a stand-in)

- [ ] Real prices and old prices for the four products
- [ ] Real delivery fee, park pickup fee (Admin > Settings)
- [ ] Delivery days and return window you can actually keep
- [ ] Free delivery switch set the way you want to run it
- [ ] Offers: buy-more savings, free gifts, free-unit rules, all of which cost you money, so check each one
- [ ] Real photos for every product (Admin > Products > Photos). Replace the stand-in images
- [ ] Real CAC certificate photo, business name and RC number (Admin > Settings)
- [ ] WhatsApp number (Admin > Settings)
- [ ] FAQ answers read and corrected for how you really work
- [ ] Reviews: leave empty until you have real ones
- [ ] Currency rates (Admin > Settings). Update them when the naira moves a lot
- [ ] Social links in the footer and menu are the right accounts
- [ ] Privacy, terms, returns and payment pages read through and edited to match what you actually do. The privacy page should mention reminder emails

## 6. Delivery and day-to-day

- [ ] Riders or courier chosen, and what you pay them agreed
- [ ] Packaging ready
- [ ] You know the rider flow: you tell the rider the 4-digit code from the order, the rider checks it with the customer
- [ ] A new-order alert reaches you: once Resend is set up (section 4), every paid order emails the support address. Until then, check Admin > Orders every day
- [ ] Units in stock entered on each product page (Admin > product > The basics). Paid orders take units off and the product shows Sold out at zero. Check the numbers now and then against what is on your shelf

## 7. Safety

- [ ] `ADMIN_DEV_BYPASS` is not set anywhere in production
- [ ] Access policy allows only your email
- [ ] Any key that was ever pasted into a chat or message is replaced with a new one
- [ ] `.dev.vars` is not in git
- [ ] A copy of the database saved: `npx wrangler d1 export eunices-store --remote --output backup.sql` (do it before launch, then now and then)

## 8. Being found

- [ ] Google Search Console: add the domain, set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the code it gives, deploy, verify
- [ ] Submit `https://YOUR-DOMAIN/sitemap.xml` in Search Console (open it first to confirm it loads)
- [ ] Share a product link in WhatsApp and Instagram to see that the preview picture and title look right
- [ ] Instagram and TikTok bios link to the product pages

## 9. Final test on a real phone, on mobile data

- [ ] Open the site, switch currency, add two products, change quantities
- [ ] Apply a discount code
- [ ] Pay for a real order and receive the email
- [ ] Track the order from the link in the email
- [ ] Confirm delivery with the code once
- [ ] Check the cart reminder email arrives
- [ ] Look at every product page on the phone one last time

## Not built yet

- Customer accounts and order history
- Loyalty points
- Back-in-stock alerts

## 10. Added later

- [ ] Admin > Settings: untick "Show placeholder reviews". They are written by us, not by buyers, and must not be live. They also switch off for any product that has a real review.
- [ ] Admin > Settings: enter the real business name, RC number and certificate photo (the page shows sample details until you do).
- [ ] Admin > Settings: add the Meta Pixel ID once the ad account is ready.
- [ ] Run `npm run db:migrate:remote` once (adds the reviews table), then deploy.
- [ ] Reviews: set the days after delivery in Admin > Settings, and print the packaging card (see docs/REVIEWS.md).
- [ ] Admin > Site text and Pages: read every heading, FAQ answer and policy page once, and edit them to match how you really work.
- [ ] Admin > Settings: store name, logo word and logo tag are final. If the name changed, replace the sharing picture (`app/opengraph-image.png`), the favicon and the app icons.
- [ ] Add the `images` binding to `wrangler.jsonc` (see docs/META-EVENTS.md), so uploaded photos are shrunk and saved as WebP. Upload each product photo again after that, because older uploads stay as they were.
- [ ] Meta Conversions API (optional, needs the Meta Pixel ID): create the token in Events Manager, run `npx wrangler secret put META_CAPI_TOKEN`, and check one test purchase in Events Manager > Test events (see docs/META-EVENTS.md).
- [ ] Run `npm run db:migrate:remote` after pulling these changes (adds the ad matching columns).
