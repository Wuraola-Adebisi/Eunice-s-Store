-- Emails waiting to go out at a set time: newsletters you schedule and automatic new product news.
CREATE TABLE IF NOT EXISTS email_jobs (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  subject TEXT NOT NULL,
  draft_json TEXT NOT NULL,
  audience TEXT NOT NULL DEFAULT 'all',
  send_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled',
  ref TEXT,
  created_at TEXT NOT NULL,
  sent_at TEXT,
  recipients INTEGER NOT NULL DEFAULT 0,
  sent INTEGER NOT NULL DEFAULT 0,
  failed INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS email_jobs_due ON email_jobs (status, send_at);

-- One-off markers, so an automatic email is never sent twice (for example "new-product:glow-table-lamp").
CREATE TABLE IF NOT EXISTS email_marks (
  key TEXT PRIMARY KEY,
  at TEXT NOT NULL
);

ALTER TABLE subscribers ADD COLUMN welcomed_at TEXT;
ALTER TABLE subscribers ADD COLUMN winback_at TEXT;
