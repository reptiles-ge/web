type ScopeStore = { getStore(): string | undefined };

export const CACHE_SCOPE_STORE = Symbol.for("reptiles.siteCacheScope");

export function currentCacheScope(): string | undefined {
  const store = (globalThis as { [CACHE_SCOPE_STORE]?: ScopeStore })[
    CACHE_SCOPE_STORE
  ];
  return store?.getStore();
}
