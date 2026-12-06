-- Orders, CMS content and webhook bookkeeping for Eunice's Store.
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  paid_at TEXT,
  shipped_at TEXT,
  delivered_at TEXT,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  delivery_type TEXT NOT NULL,
  park_id TEXT,
  park_name TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  notes TEXT,
  items_json TEXT NOT NULL,
  gifts_json TEXT NOT NULL DEFAULT '[]',
  subtotal_kobo INTEGER NOT NULL,
  savings_kobo INTEGER NOT NULL DEFAULT 0,
  delivery_fee_kobo INTEGER NOT NULL DEFAULT 0,
  total_kobo INTEGER NOT NULL,
  bachs_checkout_id TEXT,
  delivery_code TEXT,
  code_attempts INTEGER NOT NULL DEFAULT 0,
  admin_note TEXT
);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders (status, created_at);
CREATE INDEX IF NOT EXISTS orders_checkout_idx ON orders (bachs_checkout_id);

CREATE TABLE IF NOT EXISTS content (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS webhook_events (
  id TEXT PRIMARY KEY,
  received_at TEXT NOT NULL
);
