# Setting up Eunice's Store

Do these in order. Each step says what you should see when it worked.

## 1. Cloudflare: database, storage, deploy

1. Create a free Cloudflare account and a Workers & Pages plan (free is fine to start).
2. In a terminal inside the project: `npx wrangler login`.
3. Create the database: `npx wrangler d1 create eunices-store`. Copy the `database_id` it prints into `wrangler.jsonc` (replace `REPLACE_WITH_YOUR_D1_DATABASE_ID`).
4. Create the image bucket: `npx wrangler r2 bucket create eunices-store-media`.
5. Create the tables: `npm run db:migrate:remote`. You should see 0001 and 0002 marked with a tick.
6. In `wrangler.jsonc`, set `NEXT_PUBLIC_SITE_URL`. For a first test, deploy once with any value, note the `https://eunices-store.YOURNAME.workers.dev` address Cloudflare prints, put that address here and deploy again. Later, swap in your real domain. Leave `STORE_CHECKOUT_ENABLED` as `"false"` until step 4.
7. Deploy: `npm run cf:deploy`.

## 2. Secrets

Run each command and paste the value when asked:

```
npx wrangler secret put CRON_SECRET          # any long random text, 30+ characters
npx wrangler secret put RESEND_API_KEY       # from step 3
npx wrangler secret put BACHS_API_KEY        # from step 4
npx wrangler secret put BACHS_WEBHOOK_SECRET # from step 4
npx wrangler secret put EMAIL_FROM           # Eunice's Store <orders@yourdomain.com>
npx wrangler secret put ADMIN_EMAILS         # your email
npx wrangler secret put CF_ACCESS_TEAM_DOMAIN
npx wrangler secret put CF_ACCESS_AUD
```

## 3. Resend (order emails and cart reminders)

1. Make an account at resend.com and add your domain under Domains.
2. Add the DNS records Resend shows you at your domain registrar. Wait until the domain says Verified.
3. Create an API key under API Keys. That is `RESEND_API_KEY`.
4. `EMAIL_FROM` must use that domain, for example `Eunice's Store <orders@yourdomain.com>`.

## 4. Bachs (payments)

1. Make a Bachs account and copy your **sandbox** API key (starts with `sk_sandbox_`). Use it as `BACHS_API_KEY`.
2. In the Bachs dashboard add a webhook that points to `https://YOUR-DOMAIN/api/payments/webhook`. Copy the signing secret it gives you. That is `BACHS_WEBHOOK_SECRET`.
3. Set `STORE_CHECKOUT_ENABLED` to `"true"` in `wrangler.jsonc` and redeploy.
4. Make a test order on the site and pay with a Bachs test card. Check three things: the order shows as paid in the admin, you receive the confirmation email with the 4-digit code, and the confirmation page shows the code.
5. If the order stays unpaid, open the Bachs webhook log and send me the payload. The webhook field names have not been checked against a real Bachs event yet.
6. When all of that works, swap in the live key and live webhook secret and redeploy.

## 5. Admin login (Cloudflare Access)

1. Cloudflare dashboard, Zero Trust, Access, Applications, Add application, Self-hosted.
2. Domain: your site, path `/admin*`. Add a second entry for `/api/admin*`.
3. Policy: Allow, emails equal to yours.
4. Copy the Application Audience (AUD) tag into `CF_ACCESS_AUD`, and your team domain (`yourteam.cloudflareaccess.com`) into `CF_ACCESS_TEAM_DOMAIN`.
5. Visit `/admin`. You should be asked for a one-time email code, then see the admin.

## 6. Abandoned cart reminders

The schedule is already in `wrangler.jsonc` (every 30 minutes). It only needs `CRON_SECRET` and a working Resend key. In the admin, Settings tab, you can turn reminders on or off, change the delays and add a discount code to the second email. Reminders go to people who typed their email at checkout and did not pay. Each email has a stop link.

## Everyday use

- **Discount codes:** Admin, Discounts. Add a code, choose percent or naira, optional minimum order, use limit and end date. Switch it off any time.
- **Free delivery:** Admin, Settings, tick or untick "Free delivery". It changes every page at once.
- **Rider code:** every paid order shows its 4-digit code in the admin. Press "Copy rider message" and paste it into WhatsApp. The customer has the same code in their email. The rider hands over the parcel only to someone who says it.
- **Riders entering the code on the site:** off by default. Admin, Settings, tick "Let riders confirm deliveries on the website". The page is then at `/deliver`.
