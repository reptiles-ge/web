import type { ApiBindings } from "../env";

import {
  type PendingCacheClear,
  readPendingCacheClear,
  recordPendingCacheClear,
} from "../db/pendingCacheClear";
import { clearCaches, CONTENT_SCOPE } from "./revalidateSite";

export const CACHE_CLEAR_QUIET_MS = 15 * 60_000;

export const CACHE_CLEAR_MAX_WAIT_MS = 60 * 60_000;

export type DueCacheClearResult = "cleared" | "failed" | "idle" | "waiting";

export async function readCacheClearDueAt(
  env: ApiBindings,
): Promise<null | string> {
  const pending = await readPendingCacheClear(env.DB);
  return pending ? new Date(cacheClearDueAt(pending)).toISOString() : null;
}

export async function runDueCacheClear(
  env: ApiBindings,
  now = Date.now(),
): Promise<DueCacheClearResult> {
  const pending = await readPendingCacheClear(env.DB);
  if (!pending) return "idle";
  if (now < cacheClearDueAt(pending)) return "waiting";
  return (await clearCaches(env, CONTENT_SCOPE, now)) ? "cleared" : "failed";
}

export async function scheduleCacheClear(
  env: ApiBindings,
  now = Date.now(),
): Promise<null | string> {
  try {
    const pending = await recordPendingCacheClear(env.DB, now);
    return new Date(cacheClearDueAt(pending)).toISOString();
  } catch (error) {
    console.error("The cache clear could not be scheduled", error);
    return null;
  }
}

function cacheClearDueAt(pending: PendingCacheClear): number {
  return Math.min(
    pending.lastRequestedAt + CACHE_CLEAR_QUIET_MS,
    pending.firstRequestedAt + CACHE_CLEAR_MAX_WAIT_MS,
  );
}
