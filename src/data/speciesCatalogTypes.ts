import type { HerpetofaunaChecklistStatus } from "@/data/herpetofauna-checklist";
import type { SpeciesAtlasMeta } from "@/data/speciesAtlasMeta";
import type {
  Species,
  SpeciesPhotoFields,
  SpeciesQuizFields,
  SpeciesSummary,
} from "@/data/speciesTypes";

export type CatalogCard = CatalogExtras &
  SpeciesSummary & { photoCount: number; slugAliases: string[] };

export type CatalogFullSpecies = CatalogExtras & Species;

export type CatalogPhotoSpecies = CatalogExtras & SpeciesPhotoFields;

export type CatalogQuizSpecies = CatalogExtras & SpeciesQuizFields;

export type CatalogSlugSpecies = Pick<
  CatalogCard,
  "group" | "id" | "slug" | "slugAliases"
>;

type CatalogExtras = SpeciesAtlasMeta & {
  checklistStatus: HerpetofaunaChecklistStatus | null;
  class: null | string;
  featured: boolean;
  lookalikes: string[];
  order: null | string;
  slug: string;
};
