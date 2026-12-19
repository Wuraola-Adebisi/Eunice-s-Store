-- One sharing code per buyer, so friends get money off their first order and the buyer gets a thank-you code.
CREATE TABLE IF NOT EXISTS referrals (
  code TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  uses INTEGER NOT NULL DEFAULT 0,
  rewards INTEGER NOT NULL DEFAULT 0,
  last_used_at TEXT
);
