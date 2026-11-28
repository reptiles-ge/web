import type { ApiDatabase } from "./database";

export type PendingCacheClear = {
  firstRequestedAt: number;
  lastRequestedAt: number;
};

type PendingRow = {
  first_requested_at: number;
  last_requested_at: number;
};

export async function readPendingCacheClear(
  db: ApiDatabase,
): Promise<null | PendingCacheClear> {
  const row = await db
    .prepare(
      "SELECT first_requested_at, last_requested_at FROM pending_cache_clear WHERE id = 1",
    )
    .first<PendingRow>();
  return row ? fromRow(row) : null;
}

export async function recordPendingCacheClear(
  db: ApiDatabase,
  now: number,
): Promise<PendingCacheClear> {
  const row = await db
    .prepare(
      "INSERT INTO pending_cache_clear (id, first_requested_at, last_requested_at) VALUES (1, ?1, ?1) ON CONFLICT (id) DO UPDATE SET last_requested_at = MAX(last_requested_at, excluded.last_requested_at) RETURNING first_requested_at, last_requested_at",
    )
    .bind(now)
    .first<PendingRow>();
  return fromRow(row!);
}

export async function settlePendingCacheClear(
  db: ApiDatabase,
  clearedAt: number,
): Promise<void> {
  await db.batch([
    db
      .prepare(
        "DELETE FROM pending_cache_clear WHERE id = 1 AND last_requested_at <= ?",
      )
      .bind(clearedAt),
    db
      .prepare(
        "UPDATE pending_cache_clear SET first_requested_at = ?1 WHERE id = 1 AND first_requested_at < ?1",
      )
      .bind(clearedAt),
  ]);
}

function fromRow(row: PendingRow): PendingCacheClear {
  return {
    firstRequestedAt: row.first_requested_at,
    lastRequestedAt: row.last_requested_at,
  };
}
