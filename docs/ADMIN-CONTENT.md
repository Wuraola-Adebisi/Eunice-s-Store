# Editing the store from the admin

- **All products**: add a product, hide or show it, delete it, change the order. New products start hidden. The web address is fixed when the product is added, because orders and reviews point to it.
- **Product page**: every word, price and photo. Set **Units in stock** to count stock. Each paid order takes units off, the page says "Only N left" at 5 or fewer, and at 0 the product shows as sold out and cannot be ordered.
- **Pages**: returns, delivery, payments, privacy, terms and contact are ordinary pages you can edit. Add new ones, hide them or delete them. Page text understands `## heading`, `- list`, `1. list`, `[link](/shop)` and `**bold**`. `{brand}`, `{supportEmail}`, `{returnDays}` and `{whatsappLink}` fill themselves in.
- The checkout footer links to `/returns`, `/shipping`, `/privacy` and `/terms`. If you delete one of those pages, hide the link or add a page at the same address.
- **Site text**: the headings and fixed sentences around the shop (homepage headline and band, the three promises, the "Buy more, get more" and "Good to know" headings, the return promise banner, the "Still deciding?" panel, the top bar, footer text, search and sharing titles) and the two question lists (FAQ page and homepage, product pages). Empty boxes keep the standard wording.
- **Settings, store name**: the store name, logo word and logo tag. They change the logo, page titles, the footer, the web app name, emails and structured data. The social sharing picture (`app/opengraph-image.png`), the favicon and the app icons are image files, so replace those files if the name changes.
- Emails still send from the address in the `EMAIL_FROM` secret. Set it to your own name and domain once you have one.
