import { routing } from "@/i18n/routing";
import { getContributors } from "@/lib/authorsApi";
import { getPublishedGuides } from "@/lib/guideArticlesApi";
import { getNewsSummaries } from "@/lib/newsApi";
import {
  buildSearchIndex,
  type SearchCatalogs,
  type SearchContributors,
} from "@/lib/searchIndexBuild";
import { getSpeciesCatalog } from "@/lib/speciesCatalogApi";
import { staticLocaleJsonRoute } from "@/lib/staticLocaleJson";

export const dynamic = "force-static";
export const revalidate = 3600;

const route = staticLocaleJsonRoute(async (locale) => {
  const [lists, authorLists, news, guides] = await Promise.all([
    Promise.all(routing.locales.map((item) => getSpeciesCatalog(item))),
    Promise.all(routing.locales.map((item) => getContributors(item))),
    getNewsSummaries(),
    getPublishedGuides(),
  ]);
  const catalogs = {} as SearchCatalogs;
  const contributors = {} as SearchContributors;
  for (const [index, item] of routing.locales.entries()) {
    catalogs[item] = lists[index] ?? [];
    contributors[item] = authorLists[index] ?? [];
  }
  return buildSearchIndex(locale, catalogs, contributors, news, guides);
});

export const generateStaticParams = route.generateStaticParams;
export const GET = route.GET.bind(route);
