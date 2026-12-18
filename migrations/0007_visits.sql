-- Daily counts of product page views, add to carts and payment page visits, by where the visitor came from.
-- Only counts are kept: no cookies, no IP addresses and nothing that identifies a person.
CREATE TABLE IF NOT EXISTS visits (
  day TEXT NOT NULL,
  product_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  source TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, product_id, kind, source)
);

-- Where a website buyer first came from, and the product page they landed on.
ALTER TABLE orders ADD COLUMN visit_source TEXT;
ALTER TABLE orders ADD COLUMN visit_medium TEXT;
ALTER TABLE orders ADD COLUMN visit_campaign TEXT;
ALTER TABLE orders ADD COLUMN landing_product TEXT;
