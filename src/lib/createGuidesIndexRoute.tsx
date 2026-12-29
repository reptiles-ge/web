import type { Metadata } from "next";

import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { GuidesIndexPage } from "@/components/GuidesIndexPage";
import { JsonLd } from "@/components/JsonLd";
import { routing } from "@/i18n/routing";
import { guideArticleHref } from "@/lib/guideArticleHref";
import { getPublishedGuides } from "@/lib/guideArticlesApi";
import {
  GUIDES_INDEX_HEROES,
  GUIDES_INDEX_PATHS,
  guidesForView,
  type GuidesIndexView,
} from "@/lib/guidesIndex";
import { buildPageMetadata, type LocalePageProps } from "@/lib/pageMetadata";
import {
  breadcrumbListLd,
  localePageUrl,
  webPageIds,
} from "@/lib/pageStructuredData";
import {
  absoluteUrl,
  localePath,
  ogImageUrlFromSrc,
  openGraphJpeg,
  SITE_OG_IMAGE_URL,
  siteEntityId,
} from "@/lib/site";
import { pageDateFields } from "@/lib/structuredDataDates";

export function createGuidesIndexRoute(view: GuidesIndexView) {
  const pagePath = GUIDES_INDEX_PATHS[view];

  async function generateMetadata({
    params,
  }: LocalePageProps): Promise<Metadata> {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) return {};
    const t = await getTranslations({ locale, namespace: "guidesIndex" });
    const title = t(`${view}.metaTitle`);
    const ogImageUrl =
      ogImageUrlFromSrc(GUIDES_INDEX_HEROES[view].src) ?? SITE_OG_IMAGE_URL;

    return buildPageMetadata({
      description: t(`${view}.metaDescription`),
      indexable: true,
      locale,
      metadataTitle: locale === "ka" ? { absolute: title } : title,
      ogImageUrl,
      openGraphImage: openGraphJpeg(ogImageUrl, t(`${view}.heroAlt`)),
      pagePath,
      title,
    });
  }

  function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
  }

  async function Page({ params }: LocalePageProps) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);

    const [t, guides] = await Promise.all([
      getTranslations({ locale, namespace: "guidesIndex" }),
      getPublishedGuides(),
    ]);
    const url = absoluteUrl(localePath(locale, pagePath));
    const crumbs = [
      { item: localePageUrl(locale, "/"), name: t("breadcrumbHome") },
      {
        item: localePageUrl(locale, GUIDES_INDEX_PATHS.all),
        name: t("breadcrumbGuides"),
      },
      ...(view === "all" ? [] : [{ item: url, name: t(`${view}.chip`) }]),
    ];
    const jsonLd = {
      "@context": "https://schema.org",
      ...webPageIds(url),
      "@type": "CollectionPage",
      ...(await pageDateFields(pagePath, locale)),
      description: t(`${view}.metaDescription`),
      hasPart: guidesForView(guides, view).map((guide) => ({
        "@type": "Article",
        headline: guide.copy[locale].title,
        url: absoluteUrl(localePath(locale, guideArticleHref(guide))),
      })),
      inLanguage: locale,
      isPartOf: { "@id": siteEntityId("website") },
      name: t(`${view}.metaTitle`),
      url,
    };

    return (
      <>
        <JsonLd data={[jsonLd, breadcrumbListLd(crumbs)]} />
        <GuidesIndexPage guides={guides} locale={locale} view={view} />
      </>
    );
  }

  return { generateMetadata, generateStaticParams, Page };
}
