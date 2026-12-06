# Eunice's Store

Next.js 15 storefront on Cloudflare (OpenNext). Each product has its own standalone landing page at `/shop/<slug>`.

## What is in here

- Four product landing pages with pack selector (buy 2 get 1 free, free delivery on 2+, free gift on 2+), reviews, FAQ, CAC certificate section and a sticky buy bar.
- Checkout with park pickup or home delivery. Payment through Bachs, confirmed by webhook and by re-fetching the checkout session.
- A 4-digit delivery code per paid order. Riders and park agents confirm at `/deliver` with order number and code. Five wrong tries lock the order.
- Emails (confirmation, shipped, delivered) sent through Resend. Preview at `/admin/email-preview`.
- Content (settings, parks, fees, product copy) stored in Cloudflare D1 and edited at `/admin`. Images upload to R2.

## Setup

1. `npm install`
2. `npx wrangler d1 create eunices-store`, copy the `database_id` into `wrangler.jsonc`.
3. `npm run db:migrate:remote` (and `db:migrate:local` for local work).
4. `npx wrangler r2 bucket create eunices-store-media`.
5. Set secrets (see `.env.example`): `npx wrangler secret put BACHS_API_KEY` and so on.
6. Protect `/admin*` and `/api/admin*` with a Cloudflare Access application, then set `CF_ACCESS_TEAM_DOMAIN`, `CF_ACCESS_AUD`, `ADMIN_EMAILS`.
7. In the Bachs dashboard, add a webhook pointing to `https://<your-domain>/api/payments/webhook` and copy its signing secret into `BACHS_WEBHOOK_SECRET`.
8. `npm run cf:deploy`.

Keep `STORE_CHECKOUT_ENABLED=false` until prices, fees, parks, the CAC certificate and test payments are checked. Then set it to `true`.

## Placeholders to replace

Product prices, delivery fees, park list, gifts, copy, FAQ answers, the CAC certificate image and RC number, and the sample product photos.
