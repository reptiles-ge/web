import { z } from "zod";

export const SPECIES_LIST_CACHE_TAG = "species";

export const CONTENT_CACHE_TAGS = ["authors", "guides", "news"] as const;

const SPECIES_PAGE_TAG = /^species:[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function speciesPageCacheTag(id: string) {
  return `species:${id}`;
}

const siteCacheTag = z.union([
  z.enum([SPECIES_LIST_CACHE_TAG, ...CONTENT_CACHE_TAGS]),
  z.string().max(120).regex(SPECIES_PAGE_TAG),
]);

export const siteRevalidateBody = z.strictObject({
  tags: z.array(siteCacheTag).min(1).max(50),
});
