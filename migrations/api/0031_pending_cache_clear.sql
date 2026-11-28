CREATE TABLE pending_cache_clear (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  first_requested_at INTEGER NOT NULL,
  last_requested_at INTEGER NOT NULL
);
