# Eunice's Store

A product-led, editorial ecommerce storefront. The initial build establishes the visual identity and storefront structure; product category, catalogue, shipping rules, and payment credentials will be configured before launch.

## Stack
- Next.js App Router + TypeScript
- CSS design system (Tailwind can be introduced where useful)
- Planned integrations: Sanity CMS, Supabase/Postgres, Paystack, transactional email

## Design direction
- Palette: white, royal blue (#1749B8), deep navy, pale blue, and warm neutrals
- Typography: Bebas Neue, Cormorant Garamond, DM Sans, DM Mono
- Editorial product storytelling, generous whitespace, considered motion, responsive layouts

## Local development
```bash
npm install
npm run dev
```

## Before accepting orders
Connect Sanity for product/content management, implement server-side pricing and inventory validation, configure Paystack initialization and webhook verification, define domestic/international shipping and taxes, and test the complete order lifecycle.

Product names and visuals in this starter are temporary placeholders and should be replaced once the catalogue is confirmed.
