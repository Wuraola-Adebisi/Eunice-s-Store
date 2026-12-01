# Eunice's Store

An editorial ecommerce storefront with a distinctive royal-blue identity and a focus on considered home and lifestyle pieces.

## Stack
- Next.js App Router, React and TypeScript
- Component-driven page composition
- Custom responsive CSS with reduced-motion support
- Cloudinary-hosted editorial imagery
- Browser-persisted cart for the current preview
- Planned live integrations: server-side order service, payment provider and transactional email

## Design system
- Palette: royal blue (#1749B8), deep navy, cream, lime (#E3F56B) accent, plus sky, butter, lilac and peach product tones
- Typography: Bagel Fat One for display, Outfit for text
- Zigzag product rows, solid colour buy panel with quantity stepper, scalloped section edges, newsletter footer and a single hero entrance animation

## Current catalogue
The storefront currently uses a local mock catalogue containing two products. Product names, descriptions, images and prices can be updated in `app/lib/products.ts` as the launch range is confirmed.

## Current functionality
- Responsive homepage and shop catalogue
- Product detail routes, catalogue search and category filters
- Cart add/remove/quantity updates and browser local storage
- Sample review cards for layout preview
- Nigeria-focused draft terms, privacy, shipping and return policy pages
- Dynamic sitemap, robots rules, baseline security response headers, branded not-found and route-error pages

## Local development
```bash
npm install
npm run dev
```

## Environment configuration
Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin in Vercel Project Settings → Environment Variables. The sitemap and robots routes use the Vercel deployment URL automatically when this variable is absent, and localhost during local development.

## Before accepting orders
1. Replace mock content with approved product data, images, variants and prices.
2. Add the registered/legal operator name, business address, support email, telephone and verified returns address to the legal pages.
3. Confirm delivery zones, carriers, fees, delivery estimates, duties and refund processes.
4. Obtain Nigeria-qualified legal review of the terms and privacy notice against the actual business and data flows.
5. Connect a server-side order service and database; validate product prices, promotions and inventory on the server.
6. Configure the payment provider, payment verification and signed webhooks. Never trust a browser redirect or callback as proof of payment.
7. Add order confirmation, dispatch, cancellation and refund notifications, plus customer-support procedures.
8. Test the full order, payment, refund and delivery journeys before enabling checkout.

Checkout remains disabled. The cart is a browser-side convenience, not an order record or proof of purchase. FIRST10 is a design-stage discount preview, not a live commercial offer.
