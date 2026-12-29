import type { SpeciesSummary } from "@/data/speciesTypes";
import type { GuideArticleSummary } from "@/lib/guideArticlesApi";

import { guideArticleRoute } from "@/data/guideArticleRoutes";
import {
  dedupeGuideLinks,
  getSpeciesGuideLinks,
  type HubClusterCard,
} from "@/lib/clusterGuides";

export const SPECIES_GUIDE_LINK_LIMIT = 6;

export function getSpeciesProfileGuideLinks(
  species: Pick<SpeciesSummary, "danger" | "genus" | "id">,
  articles: readonly GuideArticleSummary[],
): HubClusterCard[] {
  const practical: HubClusterCard[] = articles.flatMap((article) => {
    if (!article.messageKey || article.pathname.startsWith("/guides/"))
      return [];
    if (!(
      article.relatedSpeciesIds?.includes(species.id) ||
      article.profileSpeciesIds?.includes(species.id)
    ))
      return [];
    return [
      {
        href: guideArticleRoute(
          article.pathname as import("@/data/guideArticlePaths").GuideArticlePath,
        ),
        key: article.messageKey,
        kind: "page",
      },
    ];
  });
  return dedupeGuideLinks([
    ...practical,
    ...getSpeciesGuideLinks(species),
  ]).slice(0, SPECIES_GUIDE_LINK_LIMIT);
}
