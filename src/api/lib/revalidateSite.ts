import {
  CONTENT_CACHE_TAGS,
  SPECIES_LIST_CACHE_TAG,
  speciesPageCacheTag,
} from "@/lib/siteCacheTags";

import type { ApiBindings } from "../env";

import { settlePendingCacheClear } from "../db/pendingCacheClear";
import { generationTtlMs } from "./cache";
import { purgeApiCache } from "./cachePurge";
import { ApiError } from "./errors";
import { SITE_ORIGIN } from "./origins";

export type SiteCacheScope = "everything" | readonly string[];

export const SPECIES_LIST_SCOPE: readonly string[] = [SPECIES_LIST_CACHE_TAG];

export const CONTENT_SCOPE: readonly string[] = [
  SPECIES_LIST_CACHE_TAG,
  ...CONTENT_CACHE_TAGS,
];

export async function clearCaches(
  env: ApiBindings,
  scope: SiteCacheScope = "everything",
  startedAt = Date.now(),
) {
  const purged = await purgeApiCache(env);
  if (purged === "purged") await settle(generationTtlMs(env));
  const cleared = await clearSiteCache(env, scope);
  const done = cleared && purged === "purged";
  if (done && coversPendingClear(scope)) {
    await forgetPendingClear(env, startedAt);
  }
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

export function speciesPagesScope(ids: readonly string[]): readonly string[] {
  return ids.map(speciesPageCacheTag);
}

export function speciesStatusScope(ids: readonly string[]): readonly string[] {
  return [SPECIES_LIST_CACHE_TAG, ...speciesPagesScope(ids)];
}

async function clearSiteCache(env: ApiBindings, scope: SiteCacheScope) {
  if (!env.SITE || !env.REVALIDATE_TOKEN) {
    console.error("Site revalidation is not configured");
    return false;
  }
  if (scope !== "everything" && scope.length === 0) return true;
  try {
    const response = await env.SITE.fetch(
      new Request(`${SITE_ORIGIN}/api/revalidate`, {
        headers: {
          Authorization: `Bearer ${env.REVALIDATE_TOKEN}`,
          ...(scope === "everything"
            ? {}
            : { "Content-Type": "application/json" }),
        },
        method: "POST",
        ...(scope === "everything"
          ? {}
          : { body: JSON.stringify({ tags: [...new Set(scope)] }) }),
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

function coversPendingClear(scope: SiteCacheScope) {
  return (
    scope === "everything" || CONTENT_SCOPE.every((tag) => scope.includes(tag))
  );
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
