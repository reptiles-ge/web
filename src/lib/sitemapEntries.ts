import type { MetadataRoute } from "next";

import type { AnimalGroup } from "@/data/speciesAtlasMeta";

import {
  sitemapPathDatePublished,
  sitemapQuizDatePublished,
  sitemapRegionDatePublished,
} from "@/data/pageLastModified";
import { regions } from "@/data/regions";
import { type AppLocale, routing } from "@/i18n/routing";
import { getContributors } from "@/lib/authorsApi";
import { CLUSTER_GUIDE_LIST, hasGuideSpecies } from "@/lib/clusterGuides";
import {
  creditAuthorAlternates,
  creditAuthorUrl,
  type CreditPhotoSource,
  getCreditAuthorPhotos,
} from "@/lib/creditAuthors";
import { GROUP_HUB_LIST, GROUP_HUBS } from "@/lib/groupHubs";
import { guideArticleHref } from "@/lib/guideArticleHref";
import { getPublishedGuides } from "@/lib/guideArticlesApi";
import {
  GUIDES_INDEX_HEROES,
  GUIDES_INDEX_PATHS,
  GUIDES_INDEX_VIEWS,
  guidesForView,
} from "@/lib/guidesIndex";
import { LEGAL_PATHS } from "@/lib/legalPages";
import {
  newsArticleAlternates,
  newsArticleModifiedDateTime,
  newsArticleUrl,
  newsDateTime,
  newsIndexDateFields,
} from "@/lib/news";
import { getNewsSummaries } from "@/lib/newsApi";
import {
  getNewsPage,
  newsArchiveAlternates,
  newsArchivePages,
  newsPageCounts,
  newsPageDateModified,
  newsPageUrl,
} from "@/lib/newsPages";
import { liveQuizzes } from "@/lib/quizzes";
import {
  absoluteUrl,
  localeAlternates,
  localePath,
  quizAlternates,
  quizPageUrl,
} from "@/lib/site";
import {
  creditAuthorPageImageUrls,
  guidePageImageUrls,
  speciesPageImageUrls,
} from "@/lib/sitemapImages";
import {
  type CatalogCard,
  getCreditPhotoCatalog,
  getSpeciesCatalog,
} from "@/lib/speciesCatalogApi";
import { regionHref } from "@/lib/speciesRoutes";
import {
  getSpeciesSlugMaps,
  liveSpeciesAlternates,
  liveSpeciesPageUrl,
} from "@/lib/speciesSlugRuntime";
import {
  authorModifiedDate,
  pageModifiedDate,
  quizModifiedDate,
  regionModifiedDate,
} from "@/lib/structuredDataDates";

export const speciesSections = {
  amphibian: "amphibians",
  bird: "birds",
  fish: "fish",
  insect: "insects",
  lizard: "reptiles",
  mammal: "mammals",
  scorpion: "arachnids",
  snake: "reptiles",
  spider: "arachnids",
  turtle: "reptiles",
} as const satisfies Record<AnimalGroup, string>;
export const otherSections = ["pages", "guides", "authors", "news"] as const;
export type SitemapSection =
  (typeof otherSections)[number] | (typeof speciesSections)[AnimalGroup];

type SitemapEntry = MetadataRoute.Sitemap[number] & {
  datePublished?: string;
};

export default async function sitemap(
  section?: SitemapSection,
): Promise<MetadataRoute.Sitemap> {
  const include = (name: SitemapSection) => !section || section === name;
  const species =
    !section || Object.values(speciesSections).some((name) => name === section);
  const needsCatalog = species || include("authors") || include("pages");
  const entries: SitemapEntry[] = [];
  const seen = new Set<string>();

  function push(entry: SitemapEntry) {
    if (seen.has(entry.url)) return;
    seen.add(entry.url);
    const { lastModified, ...rest } = entry;
    entries.push(lastModified ? { ...rest, lastModified } : rest);
  }

  const [catalogs, creditPhotos, contributors, news, slugMaps, guides] =
    await Promise.all([
      needsCatalog
        ? Promise.all(
            routing.locales.map((locale) => getSpeciesCatalog(locale)),
          )
        : [],
      species || include("authors") ? getCreditPhotoCatalog() : [],
      include("authors") ? getContributors(routing.defaultLocale) : [],
      include("news") ? getNewsSummaries() : [],
      species ? getSpeciesSlugMaps() : null,
      include("guides") ? getPublishedGuides() : [],
    ]);
  const photosById = new Map(creditPhotos.map((item) => [item.id, item]));
  const pending: Array<Promise<SitemapEntry>> = [];
  const add = (entry: Promise<SitemapEntry> | SitemapEntry) =>
    pending.push(Promise.resolve(entry));
  const archivePageCounts = newsPageCounts(news);

  routing.locales.forEach((locale, index) => {
    const cards = catalogs[index] ?? [];
    const localeNews = news.filter((article) => article.copy[locale]);
    const page = (
      href: Parameters<typeof localePath>[1],
      lastModified?: null | string,
      datePublished?: string,
    ) =>
      pageEntry(
        { cards, creditPhotos, locale },
        href,
        lastModified,
        datePublished,
      );
    if (include("pages")) {
      add(page("/"));
      add(page("/contact"));
      add(page("/developers"));
      add(page("/about"));
      add(page("/photo-use"));
      for (const path of Object.values(LEGAL_PATHS)) add(page(path));
    }
    if (include("news")) {
      add(page("/news", newsIndexDateFields(localeNews).dateModified));
      for (const newsPageNumber of newsArchivePages(
        locale,
        archivePageCounts,
      )) {
        const newsPage = getNewsPage(localeNews, newsPageNumber);
        add({
          alternates: {
            languages: newsArchiveAlternates(
              locale,
              newsPageNumber,
              archivePageCounts,
            ).languages,
          },
          lastModified: toLastModified(
            newsPageDateModified(localeNews[0], newsPage?.articles ?? []),
          ),
          url: newsPageUrl(locale, newsPageNumber),
        });
      }
    }
    if (include("guides")) {
      for (const article of guides) {
        add(
          page(
            guideArticleHref(article),
            article.updatedAt,
            article.publishedAt,
          ).then((entry) => ({
            ...entry,
            images: guidePageImageUrls([article.hero.src]),
          })),
        );
      }
      for (const view of GUIDES_INDEX_VIEWS) {
        const members = guidesForView(guides, view);
        const updated = members
          .map((guide) => guide.updatedAt)
          .toSorted()
          .at(-1);
        add(
          page(GUIDES_INDEX_PATHS[view], updated).then((entry) => ({
            ...entry,
            images: guidePageImageUrls([GUIDES_INDEX_HEROES[view].src]),
          })),
        );
      }
    }
    if (include("authors")) add(page("/authors"));
    if (include("pages")) {
      add(page("/species"));
      add(page("/venomous-snakes"));
      add(page("/risk-to-humans"));
      add(page("/dangerous-animals"));
      add(page("/quiz"));
      for (const quiz of liveQuizzes()) {
        const { languages } = quizAlternates(locale, quiz.id);
        add(
          quizModifiedDate(quiz.id, locale, cards).then((date) => ({
            alternates: { languages },
            datePublished: sitemapQuizDatePublished(quiz.id),
            lastModified: toLastModified(date),
            url: quizPageUrl(locale, quiz.id),
          })),
        );
      }
    }
    if (species) {
      for (const guide of CLUSTER_GUIDE_LIST) {
        if (!include(speciesSections[GROUP_HUBS[guide.parentHub].group]))
          continue;
        if (!hasGuideSpecies(guide, cards)) continue;
        const images = guidePageImageUrls([guide.heroImage]);
        add(
          page(guide.pathname).then((entry) => ({
            ...entry,
            ...(images.length > 0 ? { images } : {}),
          })),
        );
      }

      for (const hub of GROUP_HUB_LIST) {
        if (!include(speciesSections[hub.group])) continue;
        if (cards.some((card) => card.group === hub.group)) add(page(hub.path));
      }
    }
    if (include("pages")) {
      add(page("/regions"));

      for (const region of regions) {
        add(
          regionModifiedDate(region.id, locale, cards).then((date) =>
            page(
              regionHref(region.id),
              date,
              sitemapRegionDatePublished(region.id),
            ),
          ),
        );
      }
    }
    if (slugMaps)
      for (const item of cards) {
        if (!include(speciesSections[item.group])) continue;
        const { languages } = liveSpeciesAlternates(slugMaps, locale, item.id);
        const photos = photosById.get(item.id);
        const images = photos ? speciesPageImageUrls(photos) : [];
        add({
          alternates: { languages },
          datePublished: item.publishedAt,
          lastModified: toLastModified(item.updatedAt),
          url: liveSpeciesPageUrl(slugMaps, locale, item.id),
          ...(images.length > 0 ? { images } : {}),
        });
      }

    for (const author of contributors) {
      const photos = getCreditAuthorPhotos(author, creditPhotos);
      const { languages } = creditAuthorAlternates(locale, author.id);
      const images = creditAuthorPageImageUrls(author.portraitSrc, photos);
      add(
        authorModifiedDate(author, locale, cards, creditPhotos).then(
          (date) => ({
            alternates: { languages },
            datePublished: author.publishedAt ?? undefined,
            lastModified: toLastModified(date),
            url: creditAuthorUrl(locale, author.id),
            ...(images.length > 0 ? { images } : {}),
          }),
        ),
      );
    }

    for (const article of localeNews) {
      const { languages } = newsArticleAlternates(locale, article);
      add({
        alternates: { languages },
        datePublished: newsDateTime(article.publishedAt),
        lastModified: toLastModified(newsArticleModifiedDateTime(article)),
        url: newsArticleUrl(locale, article.slug),
      });
    }
  });

  for (const entry of await Promise.all(pending)) push(entry);
  return entries;
}

async function pageEntry(
  {
    cards,
    creditPhotos,
    locale,
  }: {
    cards: readonly CatalogCard[];
    creditPhotos: readonly CreditPhotoSource[];
    locale: AppLocale;
  },
  href: Parameters<typeof localePath>[1],
  lastModified?: null | string,
  datePublished?: string,
): Promise<SitemapEntry> {
  const { languages } = localeAlternates(locale, href);
  const path = typeof href === "string" ? href : (href?.pathname ?? "/");
  return {
    alternates: { languages },
    datePublished: datePublished ?? sitemapPathDatePublished(path),
    lastModified: toLastModified(
      lastModified === undefined
        ? await pageModifiedDate(path, locale, cards, creditPhotos)
        : lastModified,
    ),
    url: absoluteUrl(localePath(locale, href)),
  };
}

function toLastModified(isoDate: null | string | undefined) {
  if (!isoDate || Number.isNaN(Date.parse(isoDate))) return undefined;
  return isoDate;
}
