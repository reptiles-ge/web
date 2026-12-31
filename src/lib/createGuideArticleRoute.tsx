import type { Metadata } from "next";

import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import type { GuideArticlePath } from "@/data/guideArticlePaths";

import { CoverImagePreload } from "@/components/CoverImagePreload";
import {
  GUIDE_HERO_SIZES,
  GuideArticlePage,
} from "@/components/GuideArticlePage";
import { JsonLd } from "@/components/JsonLd";
import { type GuideArticleImage } from "@/data/guideArticles";
import { optimizedEntry, optimizedImgSrc } from "@/data/optimizedImages";
import { openGraphLocale } from "@/i18n/localeMeta";
import { type AppLocale, routing } from "@/i18n/routing";
import { GROUP_HUBS } from "@/lib/groupHubs";
import { guideArticleHref, managedGuideId } from "@/lib/guideArticleHref";
import {
  getPublishedGuide,
  getPublishedGuideByPath,
  getPublishedGuides,
  type PublishedGuide,
} from "@/lib/guideArticlesApi";
import { guideRelatedSpecies } from "@/lib/guideRelatedSpecies";
import { GUIDES_INDEX_PATHS } from "@/lib/guidesIndex";
import { guideImageRights } from "@/lib/imageRights";
import { kaMetaDescriptionOverride } from "@/lib/kaMetaDescriptionOverrides";
import {
  breadcrumbListLd,
  localePageUrl,
  pageNodeId,
  speciesTaxonRef,
  webPageRef,
} from "@/lib/pageStructuredData";
import {
  absoluteImageUrl,
  absoluteUrl,
  localeAlternates,
  localePath,
  OG_IMAGE_WIDTH,
  openGraphJpeg,
  organizationRef,
  siteConfig,
  siteEntityId,
} from "@/lib/site";
import { getSpeciesCatalog } from "@/lib/speciesCatalogApi";

type Props = { params: Promise<{ locale: string; slug?: string }> };

const RELATED_LIMIT = 5;

export function createGuideArticleRoute(pathname: GuideArticlePath) {
  return guideRoute(() => getPublishedGuideByPath(pathname));
}

export function createManagedGuideRoute() {
  return guideRoute(async ({ params }) => {
    const { slug } = await params;
    if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
    const id = managedGuideId(slug);
    const found = await getPublishedGuide(id);
    return found?.pathname === `/guides/${id}` ? found : null;
  });
}

function guideImageObject(image: GuideArticleImage, locale: AppLocale) {
  const { height, url, width } = renderedImage(image);
  return {
    "@type": "ImageObject",
    caption: image.alt[locale],
    contentUrl: url,
    height,
    url,
    width,
    ...guideImageRights(image, locale),
  };
}

function guideRoute(load: (props: Props) => Promise<null | PublishedGuide>) {
  async function generateMetadata(props: Props): Promise<Metadata> {
    const { params } = props;
    const { locale: value } = await params;
    if (!hasLocale(routing.locales, value)) return {};
    const locale = value;
    const article = await load(props);
    if (!article) notFound();
    const href = guideArticleHref(article);
    const copy = article.copy[locale];
    const url = absoluteUrl(localePath(locale, href));
    const description = kaMetaDescriptionOverride(
      locale,
      new URL(url).pathname,
      copy.description,
    );
    const image = guideShareImage(article, locale);

    return {
      alternates: localeAlternates(locale, href),
      description,
      openGraph: {
        description,
        images: [image],
        locale: openGraphLocale(locale),
        modifiedTime: article.updatedAt,
        publishedTime: article.publishedAt,
        siteName: siteConfig.name,
        title: copy.metaTitle,
        type: "article",
        url,
      },
      title: { absolute: copy.metaTitle },
      twitter: {
        card: "summary_large_image",
        description,
        images: [image.url],
        title: copy.metaTitle,
      },
    };
  }

  async function Page(props: Props) {
    const { params } = props;
    const { locale: value } = await params;
    if (!hasLocale(routing.locales, value)) notFound();
    const locale = value;
    setRequestLocale(locale);
    const article = await load(props);
    if (!article) notFound();
    const href = guideArticleHref(article);
    const parent = GROUP_HUBS[article.parentHub];

    const [tShared, tParent, tIndex, catalog] = await Promise.all([
      getTranslations({ locale, namespace: "groupHubShared" }),
      getTranslations({ locale, namespace: parent.messageKey }),
      getTranslations({ locale, namespace: "guidesIndex" }),
      getSpeciesCatalog(locale),
    ]);
    const mentions = guideRelatedSpecies(article, catalog).map((species) =>
      speciesTaxonRef(locale, species),
    );
    const copy = article.copy[locale];
    const url = absoluteUrl(localePath(locale, href));
    const dates = {
      dateModified: article.updatedAt,
      datePublished: article.publishedAt,
    };
    const shareImage = guideShareImage(article, locale);
    const heroImage = guideImageObject(article.hero, locale);
    const heroRights = guideImageRights(article.hero, locale);
    const breadcrumbLd = breadcrumbListLd([
      { item: localePageUrl(locale, "/"), name: tShared("breadcrumbHome") },
      {
        item: localePageUrl(locale, GUIDES_INDEX_PATHS.all),
        name: tIndex("breadcrumbGuides"),
      },
      { item: url, name: copy.title },
    ]);
    const articleLd = {
      "@context": "https://schema.org",
      "@id": pageNodeId(url, "article"),
      "@type": "Article",
      articleSection: tParent("breadcrumbCurrent"),
      author: organizationRef(),
      citation: article.sources.map((source) => ({
        "@type": "CreativeWork",
        name: source.name,
        url: source.url,
      })),
      dateModified: dates.dateModified,
      datePublished: dates.datePublished,
      description: copy.description,
      headline: copy.title,
      image: [
        {
          "@type": "ImageObject",
          caption: shareImage.alt,
          contentUrl: shareImage.url,
          height: shareImage.height,
          url: shareImage.url,
          width: shareImage.width,
          ...heroRights,
        },
        heroImage,
      ],
      inLanguage: locale,
      isPartOf: { "@id": siteEntityId("website") },
      mainEntityOfPage: webPageRef(url),
      ...(mentions.length > 0 ? { mentions } : {}),
      publisher: organizationRef(),
      url,
    };

    return (
      <>
        <CoverImagePreload sizes={GUIDE_HERO_SIZES} src={article.hero.src} />
        <JsonLd data={[articleLd, breadcrumbLd]} />
        <GuideArticlePage
          article={article}
          dates={dates}
          locale={locale}
          related={await relatedGuideArticles(article)}
        />
      </>
    );
  }

  return {
    generateMetadata,
    generateStaticParams: () => routing.locales.map((locale) => ({ locale })),
    Page,
  };
}

function guideShareImage(article: PublishedGuide, locale: AppLocale) {
  return openGraphJpeg(
    absoluteImageUrl(article.ogImage),
    article.hero.alt[locale],
  );
}

async function relatedGuideArticles(article: PublishedGuide) {
  const others = (await getPublishedGuides()).filter(
    (item) => item.id !== article.id,
  );
  if (article.relatedGuideIds) {
    return article.relatedGuideIds.flatMap((id) =>
      others.filter((item) => item.id === id),
    );
  }
  return [
    ...others.filter((item) => item.parentHub === article.parentHub),
    ...others.filter((item) => item.parentHub !== article.parentHub),
  ].slice(0, RELATED_LIMIT);
}

function renderedImage(image: GuideArticleImage) {
  const src = optimizedImgSrc(image.src, OG_IMAGE_WIDTH);
  const entry = optimizedEntry(image.src);
  const width =
    entry?.widths.find((item) => item >= OG_IMAGE_WIDTH) ??
    entry?.widths.at(-1) ??
    image.width;
  return {
    height: Math.round((width * image.height) / image.width),
    url: absoluteImageUrl(src),
    width,
  };
}
