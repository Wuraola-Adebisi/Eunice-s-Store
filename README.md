# Eunice's Store

An editorial ecommerce storefront with a distinctive royal-blue identity and a focus on considered home and lifestyle pieces.

## Stack
- Next.js App Router, React and TypeScript
- Sanity Studio and Content Lake for product and store content
- Component-driven page composition
- Custom responsive CSS with reduced-motion support
- Cloudinary-hosted editorial imagery and Sanity-hosted product images
- Browser-persisted cart for the current preview
- Planned live integrations: server-side order service, Paystack and transactional email

## Sanity CMS

The Sanity schemas and embedded Studio are configured in this repository.

### Studio
- Open the embedded Studio at `/studio` after configuring the environment variables below.
- Studio configuration: `sanity.config.ts`
- CLI configuration: `sanity.cli.ts`
- Schemas: `sanity/schemas/`

### Content types
- **Products:** name, slug, short/full description, category, SKU, NGN price, previous price, stock availability, active/featured flags, display order, main image, gallery, tags and SEO fields.
- **Categories:** name, slug, description, image, display order and active status.
- **Homepage:** hero content, welcome offer, offer image/code and selected featured products.
- **Store settings:** support email/phone, social links, support hours, shipping/returns summaries and announcement.

### Connect a Sanity project
1. Create a Sanity project at https://www.sanity.io/manage (or select an existing project).
2. Create or use the `production` dataset.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
5. Add `http://localhost:3000` as a CORS origin in the Sanity project settings.
6. Run `npm install`, then `npm run dev`.
7. Open `http://localhost:3000/studio` and sign in to manage content.
8. Add the same public environment variables to the Vercel project for deployment.

The storefront reads published products from Sanity when the project is configured. If the project is not configured, it continues to use the existing mock catalogue. If Sanity is configured but has no published products, the shop displays an empty collection rather than silently showing mock products.

Sanity project creation and account access are not performed by this repository change. The project ID, dataset and local/Vercel CORS origins must be configured by an account member.

## Design system
- Palette: white, royal blue (#1749B8), deep navy, pale blue and cool neutrals
- Typography: Bebas Neue, Cormorant Garamond, DM Sans and DM Mono
- Editorial layouts, image-led product cards, responsive navigation and subtle motion

## Current functionality
- Responsive homepage and shop catalogue
- Sanity-powered product catalogue with mock fallback before CMS connection
- Product detail routes, catalogue search and category filters
- Cart add/remove/quantity updates and browser local storage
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
1. Replace mock content with approved product data, images, variants and prices in Sanity.
2. Add the registered/legal operator name, business address, support email, telephone and verified returns address to the legal pages.
3. Confirm delivery zones, carriers, fees, delivery estimates, duties and refund processes.
4. Obtain Nigeria-qualified legal review of the terms and privacy notice against the actual business and data flows.
5. Connect a server-side order service and database; validate product prices, promotions and inventory on the server.
6. Configure the payment provider, payment verification and signed webhooks. Never trust a browser redirect or callback as proof of payment.
7. Add order confirmation, dispatch, cancellation and refund notifications, plus customer-support procedures.
8. Test the full order, payment, refund and delivery journeys before enabling checkout.

Checkout remains disabled. The cart is a browser-side convenience, not an order record or proof of purchase. FIRST10 is a design-stage discount preview, not a live commercial offer.
