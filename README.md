# Eunice's Store

An editorial ecommerce storefront with a distinctive royal-blue identity and a focus on considered home and lifestyle pieces.

## Stack
- Next.js App Router, React and TypeScript
- Custom responsive CSS with reduced-motion support
- Cloudinary-hosted editorial imagery
- Browser-persisted cart
- Supabase for private order records
- Paystack hosted checkout, server-side verification and signed webhooks

## Design system
- Palette: royal blue (#1749B8), deep navy, cream, lime (#E3F56B) accent, plus sky, butter, lilac and peach product tones
- Typography: Bagel Fat One for display, Outfit for text
- Zigzag product rows, solid colour buy panel, scalloped section edges and a single hero entrance animation

## Current catalogue
The storefront currently uses a local mock catalogue containing two products. Product names, descriptions, images and prices can be updated in `app/lib/products.ts`. Checkout recalculates prices from this catalogue on the server and ignores browser-supplied prices.

## Checkout architecture
- The cart is a browser-side convenience, not proof of an order.
- Checkout validates customer and delivery details and rechecks product IDs, availability, quantities and prices on the server.
- Orders are stored in the private Supabase `store_orders` table.
- Paystack initializes a hosted transaction; the customer is redirected to Paystack.
- The return page verifies the transaction server-to-server and compares amount and currency against the stored order.
- The signed Paystack webhook independently verifies successful payments and updates order status.
- Card details are handled by Paystack and are not stored by this application.
- No discount is applied. The former FIRST10 preview is not a live promotion.

## Environment configuration
Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `PAYSTACK_SECRET_KEY` as server-only environment variables. Set `STORE_DELIVERY_FEE_KOBO` only after delivery rates are approved. Keep `STORE_CHECKOUT_ENABLED=false` until product prices, delivery fees, legal pages, test transactions and fulfilment have been checked.

Never expose the Supabase service role key or Paystack secret key in client-side code or `NEXT_PUBLIC_*` variables.

## Local development
```bash
npm install
npm run dev
```

## Before accepting live orders
1. Confirm product data, prices, stock and variants.
2. Confirm delivery zones, carriers, fees, delivery estimates and refund processes.
3. Complete legal business details and review the privacy, terms, shipping and returns pages.
4. Add Supabase and Paystack credentials to Vercel.
5. Test successful, declined, abandoned and duplicate payment attempts using Paystack test credentials.
6. Verify webhook delivery, amount mismatches, order confirmation and fulfilment workflows.
7. Only then switch to live Paystack credentials and enable checkout.
