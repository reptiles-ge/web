import type { SpeciesSummary } from "@/data/speciesTypes";
import type { PublishedGuide } from "@/lib/guideArticlesApi";

export function guideRelatedSpecies(
  article: Pick<PublishedGuide, "profileSpeciesIds" | "relatedSpeciesIds">,
  catalog: readonly SpeciesSummary[],
) {
  const byId = new Map(catalog.map((item) => [item.id, item]));
  const speciesIds = article.relatedSpeciesIds?.length
    ? article.relatedSpeciesIds
    : (article.profileSpeciesIds ?? []);
  return speciesIds.flatMap((id) => {
    const item = byId.get(id);
    return item ? [item] : [];
  });
}
