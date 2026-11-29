import type { SpeciesColor } from "@/lib/speciesColors";

export type DangerLevel = "Harmless" | "High" | "Moderate";

export type GalleryImage = {
  credit?: PhotoCredit;
  photoConfidence?: PhotoConfidence;
  src: string;
};

export type PhotoCredit = {
  authorId?: string;
  date?: string;
  lat?: number;
  lng?: number;
  location?: string;
  photoConfidence?: PhotoConfidence;
  photographer?: string;
  url?: string;
};

export type Species = {
  audio?: SpeciesAudio;
  behavior: string;
  caution?: SpeciesCaution;
  commonName: string;
  conservation: string;
  danger?: DangerLevel;
  description: string;
  diet: string;
  facts: string[];
  family: string;
  faq?: SpeciesFaq[];
  fieldRecords?: SpeciesFieldRecord[];
  gallery: GalleryImage[];
  genus: string;
  habitat: string;
  id: string;
  identification?: SpeciesIdentification;
  image?: string;
  imageCredit?: PhotoCredit;
  interaction?: string;
  location: string;
  mobileImage?: string;
  mobileImageCredit?: PhotoCredit;
  overview: string;
  publishedAt: string;
  scientificName: string;
  sources: SpeciesSource[];
  stats: SpeciesStat[];
  updatedAt: string;
};

export const SPECIES_CAUTION_KINDS = [
  "where",
  "when",
  "why",
  "encounter",
] as const;

export type SpeciesAudio = {
  date?: string;
  location?: string;
  recordist?: string;
  src: string;
  url?: string;
};

export type SpeciesCaution = Partial<
  Record<SpeciesCautionKind, SpeciesCautionEntry>
>;

export type SpeciesCautionKind = (typeof SPECIES_CAUTION_KINDS)[number];

export type SpeciesFaq = {
  answer: string;
  question: string;
};

export type SpeciesFieldRecord = {
  date?: string;
  evidence?: "literature" | "observation" | "specimen";
  lat: number;
  lng: number;
  locality: string;
  note?: string;
  observer?: string;
  observerName?: string;
  source?: string;
  url?: string;
};

export type SpeciesIdentification = {
  coloration?: string;
  colors?: SpeciesColor[];
  summary: string;
  traits: string[];
};

export type SpeciesRangeMap = {
  confirmedThreshold?: number;
  copy: Record<"en" | "ka" | "ru" | "tr", SpeciesRangeMapCopy>;
  hidePoints?: boolean;
  iNaturalistTaxonId: number;
  rangeSource?: "map-regions" | "record-summary";
};

export type SpeciesRangeMapCopy = {
  confirmedStatusLabel?: string;
  intro?: string;
  mapAria?: string;
  officialRegionLabel?: string;
  rangeTitle?: string;
  regionsMetricLabel?: string;
};

export type SpeciesSource = {
  name: string;
  url?: string;
};

export type SpeciesStat = {
  label: string;
  value: string;
};

export type SpeciesTranslation = {
  behavior: string;
  caution?: SpeciesCaution;
  commonName: string;
  conservation: string;
  description: string;
  diet: string;
  facts: string[];
  faq?: SpeciesFaq[];
  fieldRecords?: SpeciesFieldRecord[];
  gallery?: GalleryImage[];
  habitat: string;
  identification?: SpeciesIdentification;
  imageCredit?: PhotoCredit;
  interaction?: string;
  location: string;
  mobileImageCredit?: PhotoCredit;
  overview: string;
  stats: SpeciesStat[];
  updatedAt?: string;
};

type PhotoConfidence = "georgia-field" | "placeholder" | "range-typical";

type SpeciesCautionEntry = { body: string; title: string };

export const SPECIES_CARD_KEYS = [
  "commonName",
  "danger",
  "description",
  "family",
  "genus",
  "id",
  "image",
  "imageCredit",
  "location",
  "mobileImage",
  "mobileImageCredit",
  "publishedAt",
  "scientificName",
  "stats",
  "updatedAt",
] as const satisfies ReadonlyArray<keyof Species>;

export type SpeciesSummary = Pick<Species, (typeof SPECIES_CARD_KEYS)[number]>;

export const SPECIES_QUIZ_KEYS = [
  ...SPECIES_CARD_KEYS,
  "facts",
  "gallery",
  "identification",
] as const satisfies ReadonlyArray<keyof Species>;

export type SpeciesQuizFields = Pick<
  Species,
  (typeof SPECIES_QUIZ_KEYS)[number]
>;

export const SPECIES_PHOTO_KEYS = [
  ...SPECIES_CARD_KEYS,
  "gallery",
] as const satisfies ReadonlyArray<keyof Species>;

export type SpeciesPhotoFields = Pick<
  Species,
  (typeof SPECIES_PHOTO_KEYS)[number]
>;
