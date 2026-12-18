-- Where each order came from. Website checkout orders are "website". Sales recorded by hand in admin
-- carry the channel they came through, for example "whatsapp" or "instagram".
ALTER TABLE orders ADD COLUMN source TEXT NOT NULL DEFAULT 'website';

-- Every change to a product's stock count: sales, restocks, recounts and returns.
CREATE TABLE IF NOT EXISTS stock_movements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  change INTEGER NOT NULL,
  stock_after INTEGER NOT NULL,
  reason TEXT NOT NULL,
  note TEXT,
  order_number TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS stock_movements_product_idx ON stock_movements (product_id, created_at);
CREATE INDEX IF NOT EXISTS stock_movements_time_idx ON stock_movements (created_at);
