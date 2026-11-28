import type { ApiBindings } from "../env";

import { settlePendingCacheClear } from "../db/pendingCacheClear";
import { generationTtlMs } from "./cache";
import { purgeApiCache } from "./cachePurge";
import { ApiError } from "./errors";
import { SITE_ORIGIN } from "./origins";

export async function clearCaches(env: ApiBindings, startedAt = Date.now()) {
  const purged = await purgeApiCache(env);
  if (purged === "purged") await settle(generationTtlMs(env));
  const cleared = await clearSiteCache(env);
  const done = cleared && purged === "purged";
  if (done) await forgetPendingClear(env, startedAt);
  return done;
}

export async function ensureSiteRevalidated(pending: Promise<boolean>) {
  if (!(await pending)) {
    throw new ApiError(
      502,
      "site_unavailable",
      "The cache could not be cleared",
    );
  }
}

async function clearSiteCache(env: ApiBindings) {
  if (!env.SITE || !env.REVALIDATE_TOKEN) {
    console.error("Site revalidation is not configured");
    return false;
  }
  try {
    const response = await env.SITE.fetch(
      new Request(`${SITE_ORIGIN}/api/revalidate`, {
        headers: { Authorization: `Bearer ${env.REVALIDATE_TOKEN}` },
        method: "POST",
      }),
    );
    if (!response.ok) {
      console.error(`Site revalidation answered ${response.status}`);
    }
    return response.ok;
  } catch (error) {
    console.error("Site revalidation failed", error);
    return false;
  }
}

async function forgetPendingClear(env: ApiBindings, clearedAt: number) {
  try {
    await settlePendingCacheClear(env.DB, clearedAt);
  } catch (error) {
    console.error("The pending cache clear could not be settled", error);
  }
}

function settle(ms: number) {
  return ms > 0
    ? new Promise<void>((resolve) => setTimeout(resolve, ms))
    : Promise.resolve();
}
