# Eunice's Store

Next.js 15 storefront on Cloudflare (OpenNext).

## What is in here

- Product landing pages at `/shop/<slug>` with pack selector, reviews, FAQ and a sticky buy bar. Each product can use its own colour preset.
- Checkout with park pickup or home delivery. Payment through Bachs, confirmed by webhook and by asking Bachs directly when the buyer returns.
- A 4-digit delivery code per paid order. Riders and park agents confirm at `/deliver` with order number and code. Five wrong tries lock the order.
- Emails (confirmation, shipped, delivered, cart reminders) sent through Resend. The owner gets an email for each paid order.
- Stock counts per product, reviews with photos, discount codes, abandoned cart reminders, and Meta Pixel plus Conversions API events.
- Everything editable at `/admin`: products (add, hide, delete, reorder), pages, site text, store name, settings, orders, reviews and discounts. Content lives in Cloudflare D1 and images in R2. See `docs/ADMIN-CONTENT.md`.

## Setup

1. `npm install`
2. `npx wrangler d1 create eunices-store`, copy the `database_id` into `wrangler.jsonc`.
3. `npm run db:migrate:remote` (and `db:migrate:local` for local work).
4. `npx wrangler r2 bucket create eunices-store-media`.
5. Set secrets (see `.env.example`): `npx wrangler secret put BACHS_API_KEY` and so on.
6. Protect `/admin*` and `/api/admin*` with a Cloudflare Access application, then set `CF_ACCESS_TEAM_DOMAIN`, `CF_ACCESS_AUD`, `ADMIN_EMAILS`.
7. In the Bachs dashboard, add a webhook pointing to `https://<your-domain>/api/payments/webhook` and copy its signing secret into `BACHS_WEBHOOK_SECRET`.
8. `npm run cf:deploy`.

Keep `STORE_CHECKOUT_ENABLED=false` until prices, fees, the CAC certificate and test payments are checked. Then set it to `true`.

## Documents

- `docs/SETUP.md`: first-time setup, step by step.
- `docs/LAUNCH-CHECKLIST.md`: what to finish before taking real orders.
- `docs/ADMIN-CONTENT.md`: what each part of the admin changes.
- `docs/REVIEWS.md` and `docs/META-EVENTS.md`: reviews and ad tracking.
