# Eunice's Store

An editorial ecommerce storefront with a distinctive royal-blue identity and a focus on considered home and lifestyle pieces.

## Stack
- Next.js App Router, React and TypeScript
- Component-driven page composition
- Custom responsive CSS with reduced-motion support
- Cloudinary-hosted product and editorial imagery
- Browser-persisted shopping bag
- Planned integrations: Sanity CMS, Supabase/Postgres, Paystack and transactional email

## Design system
- Palette: white, royal blue (#1749B8), deep navy, pale blue and cool neutrals
- Typography: Bebas Neue, Cormorant Garamond, DM Sans and DM Mono
- Editorial layouts, image-led product cards, responsive navigation and subtle motion

## Code organisation
- `app/page.tsx` and route files compose page-level components only.
- `app/components/` contains focused UI components.
- `app/lib/products.ts` is the temporary product catalogue and price formatter.
- `app/types/cart.ts` contains cart types.
- `CartContext.ts`, `CartProvider.tsx` and `useCart.ts` separate cart context, state management and consumption.
- `app/globals.css` contains shared design tokens, responsive styles and motion rules.

Keep components focused. Move reusable interface elements into their own files and keep product data and application logic out of page markup.

## Current functionality
- Responsive homepage and shop catalogue
- Static product detail routes with page-specific metadata and related-piece recommendations
- Catalogue search and category filters
- Six temporary catalogue entries using the supplied Cloudinary image URLs
- Sample NGN prices for visual review only
- Add-to-bag interactions and live bag count
- Quantity updates and item removal
- Shopping bag persistence in browser local storage
- Reduced-motion support and hover/focus feedback
- Mobile-first layouts for the homepage, catalogue, product pages, bag and content pages
- Touch-sized controls, a persistent mobile shopping-bag link and an accessible collapsible navigation menu
- Mobile catalogue search with horizontally scrollable category filters

## Local development
```bash
npm install
npm run dev
```

## Before accepting orders
1. Confirm actual product range, variants, images, specifications and retail prices.
2. Connect Sanity for product, promotion and content management.
3. Add server-side price, promotion and inventory validation.
4. Configure Paystack initialization, verification and signed webhooks.
5. Define domestic and international delivery, currencies and taxes.
6. Add order records, customer notifications and end-to-end order tests.

The current product names, descriptions and prices are mock content. Checkout remains disabled. Never trust client-side cart totals or a browser payment callback as proof of payment.
