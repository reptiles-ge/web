import { AsyncLocalStorage } from "node:async_hooks";

import { pathnames } from "@/i18n/pathnames";
import { routing } from "@/i18n/routing";
import { CACHE_SCOPE_STORE } from "@/lib/cacheScopeStore";
import { speciesPageCacheTag } from "@/lib/siteCacheTags";
import { SPECIES_HUBS } from "@/lib/speciesHubs";
import { resolveSpeciesIdInHub } from "@/lib/speciesSlugTable";

const scoped = globalThis as {
  [CACHE_SCOPE_STORE]?: AsyncLocalStorage<string | undefined>;
};
const storage = (scoped[CACHE_SCOPE_STORE] ??= new AsyncLocalStorage<
  string | undefined
>());

const SPECIES_PAGE_PREFIXES: ReadonlyArray<
  readonly [string, (typeof SPECIES_HUBS)[number]["id"]]
> = SPECIES_HUBS.flatMap((hub) =>
  routing.locales.map((locale) => {
    const localized = pathnames[`/${hub.id}/[slug]`][locale];
    const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
    return [`${prefix}${localized.replace("[slug]", "")}`, hub.id] as const;
  }),
);

export { currentCacheScope } from "@/lib/cacheScopeStore";

export function runWithCacheScope<T>(request: Request, render: () => T): T {
  return storage.run(
    speciesPageCacheScope(new URL(request.url).pathname),
    render,
  );
}

export function speciesPageCacheScope(pathname: string): string | undefined {
  for (const [prefix, hubId] of SPECIES_PAGE_PREFIXES) {
    if (!pathname.startsWith(prefix)) continue;
    const rest = pathname.slice(prefix.length).replace(/\/$/, "");
    if (!rest || rest.includes("/")) return undefined;
    const slug = decodeSegment(rest);
    const id =
      slug === undefined ? undefined : resolveSpeciesIdInHub(hubId, slug);
    return id ? speciesPageCacheTag(id) : undefined;
  }
  return undefined;
}

function decodeSegment(segment: string) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return undefined;
  }
}
