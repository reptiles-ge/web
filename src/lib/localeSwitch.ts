import type { AnimalGroup } from "@/data/speciesAtlasMeta";
import type { AppLocale } from "@/i18n/routing";
import type { PageType } from "@/lib/analytics";

import { ANIMAL_GROUPS } from "@/lib/animalGroups";
import {
  SPECIES_HUB_BY_PAGE,
  SPECIES_HUBS,
  type SpeciesHub,
  type SpeciesHubId,
} from "@/lib/speciesHubs";

export type LocaleSpeciesHref = {
  params: { slug: string };
  pathname:
    | "/amphibians/[slug]"
    | "/birds/[slug]"
    | "/fish/[slug]"
    | "/insects/[slug]"
    | "/lizards/[slug]"
    | "/mammals/[slug]"
    | "/scorpions/[slug]"
    | "/snakes/[slug]"
    | "/spiders/[slug]"
    | "/turtles/[slug]";
};

export type LocaleSwitchIndex = {
  groupById: Record<string, AnimalGroup>;
  guides: Record<string, LocaleSwitchGuide>;
  hubById: Record<string, LocaleSwitchHubId>;
  idBySlug: Record<string, string>;
  kaSlugById: Record<string, string>;
  quizzes: LocaleSwitchQuiz[];
};

export type LocaleSwitchQuiz = {
  group: "lizard" | "snake";
  id: "lizard" | "snake";
  slugs: Record<AppLocale, string>;
};

export type PackedLocaleSwitchIndex = {
  guides: LocaleSwitchIndex["guides"];
  quizzes: LocaleSwitchQuiz[];
  species: string[];
};

export type ResolvedPageContext = {
  entity_id?: string;
  group?: AnimalGroup;
  page_type: PageType;
};

type LocaleSwitchGuide = {
  group: AnimalGroup;
  id: string;
};

type LocaleSwitchHubId = SpeciesHubId;

const HUB_BY_PATH: ReadonlyMap<string, SpeciesHub> = new Map(
  SPECIES_HUBS.map((hub) => [`/${hub.id}`, hub]),
);

const STANDALONE_GUIDES = new Set([
  "/dangerous-animals",
  "/risk-to-humans",
  "/venomous-snakes",
]);

const PACKED_FIELD = " ";

const HUB_BY_GROUP: ReadonlyMap<AnimalGroup, SpeciesHubId> = new Map(
  SPECIES_HUBS.map((hub) => [hub.group, hub.id]),
);

export function localeShortLabel(code: AppLocale) {
  return code === "ka" ? "ქა" : code.toUpperCase();
}

export function packLocaleSwitchIndex(
  index: LocaleSwitchIndex,
): PackedLocaleSwitchIndex {
  return {
    guides: index.guides,
    quizzes: index.quizzes,
    species: Object.entries(index.kaSlugById).map(([id, slug]) =>
      [ANIMAL_GROUPS.indexOf(index.groupById[id]!), id, slug].join(
        PACKED_FIELD,
      ),
    ),
  };
}

export function resolvePageContextFromIndex(
  index: LocaleSwitchIndex,
  pathname: string,
  locale: AppLocale,
  params: { id?: string; slug?: string },
): ResolvedPageContext {
  if (pathname === "/") {
    return { page_type: "home" };
  }
  if (pathname === "/about") {
    return { page_type: "about" };
  }
  if (pathname === "/authors") {
    return { page_type: "author_index" };
  }
  if (pathname === "/authors/[slug]" && params.slug) {
    return { entity_id: params.slug, page_type: "author" };
  }
  if (pathname === "/contact") {
    return { page_type: "contact" };
  }
  if (pathname === "/news" || pathname === "/news/page/[page]") {
    return { page_type: "news" };
  }
  if (pathname === "/news/[slug]" && params.slug) {
    return { entity_id: params.slug, page_type: "news_article" };
  }
  if (pathname === "/species") {
    return { page_type: "atlas" };
  }
  if (pathname === "/quiz") {
    return { page_type: "quiz_index" };
  }
  if (pathname === "/regions") {
    return { page_type: "region_index" };
  }
  if (pathname === "/regions/[id]" && params.id) {
    return { entity_id: params.id, page_type: "region" };
  }
  if (pathname === "/quiz/[slug]" && params.slug) {
    const quiz = index.quizzes.find(
      (item) => item.slugs[locale] === params.slug,
    );
    return {
      entity_id: quiz?.id,
      group: quiz?.group,
      page_type: "quiz",
    };
  }

  const speciesHub = SPECIES_HUB_BY_PAGE.get(pathname)?.id;
  if (speciesHub && params.slug) {
    const id = resolveSpeciesIdFromIndex(index, params.slug);
    if (id && index.hubById[id] === speciesHub) {
      return {
        entity_id: id,
        group: index.groupById[id],
        page_type: "species",
      };
    }
    return { page_type: "other" };
  }

  const hub = HUB_BY_PATH.get(pathname);
  if (hub) {
    return {
      entity_id: hub.id,
      group: hub.group,
      page_type: "hub",
    };
  }

  const guide = index.guides[pathname];
  if (guide) {
    return {
      entity_id: guide.id,
      group: guide.group,
      page_type: "guide",
    };
  }

  if (STANDALONE_GUIDES.has(pathname)) {
    return {
      entity_id: pathname.replace(/^\//, ""),
      group: "snake",
      page_type: "guide",
    };
  }

  return { page_type: "other" };
}

export function speciesHrefForHub(
  hub: string | undefined,
  slug: string,
): LocaleSpeciesHref {
  switch (hub) {
    case "birds":
      return { params: { slug }, pathname: "/birds/[slug]" };
    case "fish":
      return { params: { slug }, pathname: "/fish/[slug]" };
    case "insects":
      return { params: { slug }, pathname: "/insects/[slug]" };
    case "lizards":
      return { params: { slug }, pathname: "/lizards/[slug]" };
    case "mammals":
      return { params: { slug }, pathname: "/mammals/[slug]" };
    case "scorpions":
      return { params: { slug }, pathname: "/scorpions/[slug]" };
    case "snakes":
      return { params: { slug }, pathname: "/snakes/[slug]" };
    case "spiders":
      return { params: { slug }, pathname: "/spiders/[slug]" };
    case "turtles":
      return { params: { slug }, pathname: "/turtles/[slug]" };
    case undefined:
    default:
      return { params: { slug }, pathname: "/amphibians/[slug]" };
  }
}

export function speciesHrefFromIndex(
  index: LocaleSwitchIndex,
  id: string,
  locale: AppLocale,
): LocaleSpeciesHref {
  const hub = index.hubById[id];
  const slug = locale === "ka" ? (index.kaSlugById[id] ?? id) : id;
  return speciesHrefForHub(hub, slug);
}

export function unpackLocaleSwitchIndex(
  packed: PackedLocaleSwitchIndex,
): LocaleSwitchIndex {
  const groupById: LocaleSwitchIndex["groupById"] = {};
  const hubById: LocaleSwitchIndex["hubById"] = {};
  const idBySlug: LocaleSwitchIndex["idBySlug"] = {};
  const kaSlugById: LocaleSwitchIndex["kaSlugById"] = {};
  for (const entry of packed.species) {
    const [groupIndex, id, slug] = entry.split(PACKED_FIELD) as [
      string,
      string,
      string,
    ];
    const group = ANIMAL_GROUPS[Number(groupIndex)]!;
    groupById[id] = group;
    hubById[id] = HUB_BY_GROUP.get(group)!;
    idBySlug[id] = id;
    idBySlug[slug] = id;
    kaSlugById[id] = slug;
  }
  return {
    groupById,
    guides: packed.guides,
    hubById,
    idBySlug,
    kaSlugById,
    quizzes: packed.quizzes,
  };
}

function resolveSpeciesIdFromIndex(index: LocaleSwitchIndex, slug: string) {
  return index.idBySlug[slug];
}
