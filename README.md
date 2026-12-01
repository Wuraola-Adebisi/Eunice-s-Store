# Eunice's Store

A product-led, editorial ecommerce storefront built around a distinctive royal-blue visual identity.

## Stack
- Next.js App Router + TypeScript
- React client-side shopping bag with local persistence
- Custom responsive CSS design system
- Planned integrations: Sanity CMS, Supabase/Postgres, Paystack, transactional email

## Design direction
- Palette: white, royal blue (#1749B8), deep navy, pale blue, and cool neutrals
- Typography: Bebas Neue, Cormorant Garamond, DM Sans, DM Mono
- Editorial product storytelling, generous whitespace and responsive layouts

## Current functionality
- Responsive homepage and storefront pages
- Shared product catalogue data in `app/lib/products.ts`
- Add-to-bag interactions
- Bag item count in the site header
- Quantity changes and item removal
- Shopping bag saved in browser local storage

## Local development
```bash
npm install
npm run dev
```

## Catalogue and checkout status
The current product names, descriptions and visuals are temporary placeholders. The cart deliberately does not display invented prices or allow checkout while the real catalogue, pricing, stock and delivery rules remain unconfirmed.

Before accepting orders:
1. Confirm product category, product data, images, prices and stock.
2. Connect Sanity for product and content management.
3. Add server-side price, promotion and inventory validation.
4. Configure Paystack payment initialization, verification and signed webhooks.
5. Define domestic and international delivery, currencies and taxes.
6. Add order records, customer notifications and an end-to-end order lifecycle test.

Never trust client-side cart totals or a browser payment callback as proof of payment.
