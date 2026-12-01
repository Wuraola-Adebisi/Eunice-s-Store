# Eunice's Store

An editorial ecommerce storefront with a distinctive royal-blue identity and a focus on considered home and lifestyle pieces.

## Stack
- Next.js App Router, React and TypeScript
- Component-driven page composition
- Custom responsive CSS with reduced-motion support
- Cloudinary-hosted product and editorial imagery
- Browser-persisted cart for the current preview
- Planned live integrations: product CMS, server-side order service, Paystack and transactional email

## Design system
- Palette: white, royal blue (#1749B8), deep navy, pale blue and cool neutrals
- Typography: Bebas Neue, Cormorant Garamond, DM Sans and DM Mono
- Editorial layouts, image-led product cards, responsive navigation and subtle motion

## Current functionality
- Responsive homepage and shop catalogue
- Static product detail routes with page-specific metadata and related-piece recommendations
- Catalogue search and category filters
- Six temporary catalogue entries using supplied Cloudinary image URLs
- Sample NGN prices for visual review only
- Add-to-cart interactions, live cart count, quantity updates and item removal
- Cart persistence in browser local storage
- Cart-side FIRST10 10% calculation for the sample catalogue
- Nigeria-focused draft terms, privacy, shipping and returns pages
- Dynamic sitemap, robots rules, baseline security response headers, branded not-found and route-error pages

## Local development
```bash
npm install
npm run dev
```

## Environment configuration
Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (your final HTTPS domain) in Vercel Project Settings → Environment Variables. The sitemap and robots routes use the Vercel deployment URL automatically when this variable is absent, and localhost during local development.

## Before accepting orders
1. Replace sample products, images, descriptions, variants and prices with approved store data.
2. Add the registered/legal operator name, business address, support email, telephone and verified returns address to the legal pages.
3. Confirm delivery zones, carriers, fees, delivery estimates, duties and refund processes.
4. Obtain Nigeria-qualified legal review of the terms and privacy notice against the actual business and data flows.
5. Connect a server-side order service and database; validate product prices, promotions and inventory on the server.
6. Configure the payment provider, payment verification and signed webhooks. Never trust a browser redirect or callback as proof of payment.
7. Add order confirmation, dispatch, cancellation and refund notifications, plus customer-support procedures.
8. Test the full order, payment, refund and delivery journeys before enabling checkout.

The current product names, descriptions and prices are mock content. Checkout remains disabled. The cart is a browser-side convenience, not an order record or proof of purchase. FIRST10 is a design-stage discount preview, not a live commercial offer.
