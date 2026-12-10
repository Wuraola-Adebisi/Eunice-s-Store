-- What the Meta Conversions API needs to match a sale to an ad click.
-- All of it is stored only when the buyer allowed marketing cookies at checkout.
ALTER TABLE orders ADD COLUMN marketing_consent INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN meta_fbp TEXT;
ALTER TABLE orders ADD COLUMN meta_fbc TEXT;
ALTER TABLE orders ADD COLUMN client_ip TEXT;
ALTER TABLE orders ADD COLUMN client_ua TEXT;
