-- Buyer reviews, collected after delivery and shown once approved.
ALTER TABLE orders ADD COLUMN review_token TEXT;
ALTER TABLE orders ADD COLUMN review_requested_at TEXT;

CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  name TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  variant TEXT NOT NULL DEFAULT '',
  photos_json TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  UNIQUE (order_id, product_id)
);
CREATE INDEX IF NOT EXISTS reviews_status_idx ON reviews (status, created_at);
CREATE INDEX IF NOT EXISTS reviews_product_idx ON reviews (product_id, status);
CREATE INDEX IF NOT EXISTS orders_review_due_idx ON orders (status, delivered_at, review_requested_at);
