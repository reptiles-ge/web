import { currentCacheScope } from "@/lib/cacheScopeStore";

export const CACHE_SCOPE_HEADER = "X-Site-Cache-Scope";

export function speciesFetchOptions(tags: string[]) {
  const scope = currentCacheScope();
  if (!scope) {
    return { init: { next: { revalidate: false as const, tags } } };
  }
  return {
    headers: { [CACHE_SCOPE_HEADER]: scope },
    init: { next: { revalidate: false as const, tags: [scope] } },
  };
}
