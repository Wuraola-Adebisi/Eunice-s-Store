# Meta Conversions API and photo optimisation

## Purchase events from the server

The browser pixel misses sales when someone uses an iPhone with tracking limits, an ad blocker or a browser that clears cookies. The server also tells Meta about each paid order, so those sales still count.

How it works:
- It runs once per order, when the order is first marked paid.
- It only runs when a Meta Pixel ID is set in Admin > Settings, the `META_CAPI_TOKEN` secret exists, and the buyer allowed marketing cookies. With "Reject optional" nothing is sent and nothing is stored.
- The browser pixel and the server send the same event id (the order id), so Meta counts the sale once.
- Email, phone, name, city and state are hashed (SHA-256) before they leave the server. The buyer's IP address, browser details and the Meta cookies are sent as Meta asks, and are stored on the order only for buyers who allowed marketing cookies.

Setup:
1. Events Manager > your pixel > Settings > Conversions API > Generate access token.
2. In the project folder: `npx wrangler secret put META_CAPI_TOKEN` and paste the token. Never put it in the code, a chat or git.
3. Optional while testing: `npx wrangler secret put META_TEST_EVENT_CODE` with the code from Events Manager > Test events. Delete it before real ads run: `npx wrangler secret delete META_TEST_EVENT_CODE`.
4. Run `npm run db:migrate:remote`, then `npm run cf:deploy`.
5. Place a test order with marketing cookies accepted. It should appear under Test events as Purchase, marked as received from both Browser and Server.

Only Purchase is sent from the server. View content, add to cart and checkout start still come from the browser pixel.
Add a sentence about this to the privacy page (Admin > Pages): ad measurement partners such as Meta receive order details when you allow marketing cookies.

## Smaller photos

Uploads from Admin and review photos are shrunk to at most 1600 pixels wide (1200 for review photos) and saved as WebP. That makes pages load much faster on mobile data. It needs the Cloudflare Images binding. Add this to `wrangler.jsonc`, next to the other bindings such as `d1_databases` and `r2_buckets`:

```jsonc
"images": {
  "binding": "IMAGES"
},
```

Then `npm run cf:deploy`. If the binding is missing, or a conversion fails, the original photo is saved, so uploads never break. Each upload counts as one image transformation on your Cloudflare account. Check the Cloudflare Images pricing page for the free allowance. Photos uploaded before this change keep their old size, so re-upload the large ones.
