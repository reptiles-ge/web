import type { CSSProperties } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  FileText,
  Phone,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import type {
  GuideArticleImage,
  GuideArticleSection,
} from "@/data/guideArticles";
import type { GuideArticleCopy } from "@/data/guideArticleTypes";
import type {
  GuideArticleSummary,
  PublishedGuide,
} from "@/lib/guideArticlesApi";

import { CoverImage } from "@/components/CoverImage";
import {
  GuideArticleToc,
  GuideArticleTocDisclosure,
} from "@/components/GuideArticleToc";
import { GuideFaqItems } from "@/components/GuideFaqItems";
import { GuideReadingProgress } from "@/components/GuideReadingProgress";
import { GuideShareButton } from "@/components/GuideShareButton";
import { Logo } from "@/components/Logo";
import { NewsShareButtons } from "@/components/NewsShareButtons";
import { PhoneLinkedText } from "@/components/PhoneLinkedText";
import { guideArticleSectionAnchor } from "@/data/guideArticles";
import { Link } from "@/i18n/navigation";
import { type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { formatContentDate } from "@/lib/formatDate";
import { GROUP_HUBS } from "@/lib/groupHubs";
import { guideArticleHref } from "@/lib/guideArticleHref";
import { GUIDES_INDEX_PATHS } from "@/lib/guidesIndex";
import { absoluteUrl, localePath } from "@/lib/site";
import { getSpeciesCatalog } from "@/lib/speciesCatalogApi";
import { getSpeciesCoverSrc } from "@/lib/speciesContent";
import { speciesHref } from "@/lib/speciesRoutes";
import { hasMeaningfulUpdate } from "@/lib/structuredDataDates";

const BODY_TEXT =
  "text-[16.5px] leading-[1.7] text-[#2a332d] lg:text-[18px] lg:leading-[1.72] dark:text-(--nw-soft)";
const WORDS_PER_MINUTE = 150;
const SPECIES_CARD_LIMIT = 3;
const PROGRESS_TARGET_ID = "guide-article-body";

type GuideArticlePageProps = {
  article: PublishedGuide;
  dates: { dateModified: string; datePublished: string };
  locale: AppLocale;
  related: readonly GuideArticleSummary[];
};

export async function GuideArticlePage({
  article,
  dates,
  locale,
  related,
}: GuideArticlePageProps) {
  const parent = GROUP_HUBS[article.parentHub];
  const [t, tShared, tNews, tNav, tIndex, catalog] = await Promise.all([
    getTranslations({ locale, namespace: "guideArticle" }),
    getTranslations({ locale, namespace: "groupHubShared" }),
    getTranslations({ locale, namespace: "news" }),
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "guidesIndex" }),
    getSpeciesCatalog(locale),
  ]);
  const copy = article.copy[locale];
  const parentLabel = tNav(article.parentHub);
  const sections = copy.sections.map((section, index) => ({
    anchor: guideArticleSectionAnchor(section.heading, locale),
    index,
    section,
  }));
  const tocItems = sections.map(({ anchor, section }) => ({
    id: anchor,
    label: section.heading,
  }));
  const byId = new Map(catalog.map((item) => [item.id, item]));
  const speciesIds = article.relatedSpeciesIds?.length
    ? article.relatedSpeciesIds
    : (article.profileSpeciesIds ?? []);
  const relatedSpecies = speciesIds
    .flatMap((id) => {
      const item = byId.get(id);
      return item ? [item] : [];
    })
    .slice(0, SPECIES_CARD_LIMIT);
  const readMinutes = guideReadMinutes(copy);
  const updated = hasMeaningfulUpdate(dates.datePublished, dates.dateModified);
  const shownDate = updated ? dates.dateModified : dates.datePublished;
  const formattedDate = formatContentDate(shownDate, locale);
  const url = absoluteUrl(localePath(locale, guideArticleHref(article)));
  const sourceCount = tNews("sourceCount", { count: article.sources.length });
  const emergencyText = (
    <>
      {tIndex("emergencyQuestion")}{" "}
      <b className="font-semibold text-(--nw-ink)">
        {tIndex("emergencyAction")}
      </b>
    </>
  );
  const callButton = (
    <a
      aria-label={tIndex("emergencyCall")}
      className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-destructive pr-4 pl-[13px] text-[15px] font-semibold tracking-[0.02em] text-white transition-[filter] hover:brightness-110"
      href="tel:112"
    >
      <Phone aria-hidden="true" className="size-[15px]" strokeWidth={2} />
      112
    </a>
  );

  return (
    <div className="editorial-page min-h-screen bg-background text-(--nw-ink)">
      <GuideReadingProgress targetId={PROGRESS_TARGET_ID} />
      <article>
        <header className="mx-auto max-w-[1440px] px-5 pt-[104px] lg:px-[60px] lg:pt-32">
          <nav aria-label={tNav("breadcrumbAria")} className="sr-only">
            <ol>
              <li>
                <Link href="/">{tShared("breadcrumbHome")}</Link>
              </li>
              <li>
                <Link href={GUIDES_INDEX_PATHS.all}>
                  {tIndex("breadcrumbGuides")}
                </Link>
              </li>
              <li aria-current="page">{copy.title}</li>
            </ol>
          </nav>
          <Link
            className="inline-flex items-center gap-1.5 text-[13px] text-(--nw-muted) hover:text-(--nw-ink) lg:hidden"
            href={GUIDES_INDEX_PATHS.all}
          >
            <ChevronLeft
              aria-hidden="true"
              className="size-3.5"
              strokeWidth={1.75}
            />
            {tIndex("breadcrumbGuides")}
          </Link>
          <div className="mt-[18px] lg:mx-auto lg:mt-0 lg:max-w-[920px] lg:text-center">
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-(--nw-muted) lg:justify-center lg:gap-2.5 lg:text-[13.5px]">
              <Link
                className="inline-flex h-[26px] items-center rounded-full bg-(--nw-surface) px-2.5 text-[12px] font-semibold text-(--nw-accent) lg:h-7 lg:px-3 lg:text-[12.5px]"
                href={parent.path}
              >
                {parentLabel}
              </Link>
              <time dateTime={shownDate}>
                {updated
                  ? tNews("updated", { date: formattedDate })
                  : formattedDate}
              </time>
              <span
                aria-hidden="true"
                className="size-[3px] rounded-full bg-(--nw-sep)"
              />
              <span className="lg:hidden">
                {tNews("readTimeShort", { minutes: readMinutes })}
              </span>
              <span className="hidden lg:inline">
                {tNews("readTime", { minutes: readMinutes })}
              </span>
            </div>
            <h1 className="mt-3.5 font-display text-[34px] leading-[1.12] font-semibold tracking-[-0.02em] text-balance lg:mt-[22px] lg:text-[60px] lg:leading-[1.06] lg:tracking-[-0.028em]">
              {copy.title}
            </h1>
            <div className="mt-[18px] flex items-center gap-2.5 lg:mt-[26px] lg:justify-center lg:gap-3.5">
              <span className="inline-flex items-center gap-2.5 text-[13px] lg:text-[14px]">
                <Logo alt="" size={32} />
                <b className="font-semibold">{t("editorial")}</b>
              </span>
              {article.sources.length > 0 ? (
                <>
                  <span
                    aria-hidden="true"
                    className="text-[13px] text-(--nw-muted) lg:hidden"
                  >
                    ·
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-[22px] w-px bg-(--nw-rule) lg:block"
                  />
                  <a
                    className="inline-flex flex-1 items-center gap-1.5 text-[13px] font-medium text-(--nw-accent) lg:flex-none lg:text-[14px]"
                    href="#sources"
                  >
                    <FileText
                      aria-hidden="true"
                      className="hidden size-[15px] lg:block"
                      strokeWidth={1.75}
                    />
                    {sourceCount}
                  </a>
                </>
              ) : (
                <span className="flex-1 lg:hidden" />
              )}
              <span
                aria-hidden="true"
                className="hidden h-[22px] w-px bg-(--nw-rule) lg:block"
              />
              <span className="hidden lg:inline-flex">
                <NewsShareButtons
                  copiedLabel={tNews("linkCopied")}
                  copyLabel={tNews("copyLink")}
                  facebookLabel={tNews("shareFacebook")}
                  url={url}
                />
              </span>
              <span className="lg:hidden">
                <GuideShareButton
                  copiedLabel={tNews("linkCopied")}
                  label={t("share")}
                  title={copy.title}
                  url={url}
                />
              </span>
            </div>
          </div>
          <figure
            className="-mx-5 mt-5 lg:mx-0 lg:mt-10"
            style={
              article.heroPosition
                ? ({ "--hero-position": article.heroPosition } as CSSProperties)
                : undefined
            }
          >
            <span className="relative block h-[260px] overflow-hidden bg-(--nw-cover) lg:h-[600px] lg:rounded-[36px]">
              <CoverImage
                alt={article.hero.alt[locale]}
                className="object-cover object-(--hero-position,50%_20%) lg:object-(--hero-position,50%_12%)"
                priority
                sizes="(max-width: 1023px) 100vw, 1320px"
                src={article.hero.src}
              />
            </span>
            <GuideImageCredit image={article.hero} locale={locale} />
          </figure>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 pt-4 lg:px-[60px] xl:pt-14">
          <div className="xl:grid xl:grid-cols-[240px_minmax(0,700px)_280px] xl:items-start xl:justify-between xl:gap-10">
            <aside className="sticky top-[100px] hidden xl:block">
              {sections.length > 2 ? (
                <GuideArticleToc
                  heading={t("contents")}
                  items={tocItems}
                  navLabel={t("contents")}
                />
              ) : null}
            </aside>

            <div className="mx-auto max-w-[700px] xl:mx-0">
              <div className="space-y-2 xl:hidden">
                <div className="flex items-center justify-between gap-4 rounded-[20px] bg-(--nw-card) px-[18px] py-4">
                  <p className="text-[14px] leading-[1.55] text-(--nw-soft)">
                    {emergencyText}
                  </p>
                  {callButton}
                </div>
                {sections.length > 2 ? (
                  <GuideArticleTocDisclosure
                    items={tocItems}
                    navLabel={t("contents")}
                    summary={`${t("contents")} · ${t("contentsCount", { count: sections.length })}`}
                  />
                ) : null}
              </div>

              <div
                className="pt-[26px] pb-10 xl:py-0 [&_p_a]:font-semibold [&_p_a]:text-(--nw-ink) [&_p_a]:decoration-(--nw-accent)/45 [&_p_a]:decoration-2 [&_p_a]:underline-offset-4 [&_p_a:hover]:text-(--nw-accent) [&_p_a:hover]:decoration-(--nw-accent)"
                id={PROGRESS_TARGET_ID}
              >
                {copy.intro ? (
                  <p className="mb-4 text-[18px] leading-[1.6] font-medium text-(--nw-ink) lg:mb-5 lg:text-[21px] lg:leading-[1.62]">
                    <PhoneLinkedText>{copy.intro}</PhoneLinkedText>
                  </p>
                ) : null}
                {copy.notice ? (
                  <p className={cn(BODY_TEXT, "mb-[18px] lg:mb-5")}>
                    <PhoneLinkedText>{copy.notice}</PhoneLinkedText>
                  </p>
                ) : null}
                {copy.quickActions ? (
                  <GuideQuickActions
                    actions={copy.quickActions}
                    locale={locale}
                  />
                ) : null}
                {copy.quickSteps ? (
                  <section
                    aria-labelledby={`${article.id}-quick-steps`}
                    className="pt-8 lg:pt-9"
                  >
                    <h2
                      className="mb-3.5 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.012em] lg:mb-4 lg:text-[30px]"
                      id={`${article.id}-quick-steps`}
                    >
                      {copy.quickSteps.heading}
                    </h2>
                    <NumberedSteps items={copy.quickSteps.items} />
                  </section>
                ) : null}

                {sections.map(({ anchor, index, section }) => (
                  <GuideArticleSectionView
                    anchor={anchor}
                    article={article}
                    index={index}
                    key={anchor}
                    locale={locale}
                    section={section}
                  />
                ))}

                <aside
                  aria-labelledby={`${article.id}-summary`}
                  className="mt-10 rounded-[22px] bg-(--nw-card) p-5 lg:mt-11 lg:p-6"
                >
                  <h2
                    className="text-[11px] font-semibold tracking-[0.16em] text-(--nw-muted) uppercase"
                    id={`${article.id}-summary`}
                  >
                    {t("summary")}
                  </h2>
                  <p className="mt-3 text-[16.5px] leading-[1.65] text-(--nw-ink) lg:text-[17px]">
                    <PhoneLinkedText>{copy.summary}</PhoneLinkedText>
                  </p>
                </aside>

                {copy.faq.length > 0 ? (
                  <section className="pt-10 lg:pt-11">
                    <h2 className="mb-3 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.012em] lg:mb-4 lg:text-[30px]">
                      {t("faq")}
                    </h2>
                    <GuideFaqItems id={article.id} items={copy.faq} />
                  </section>
                ) : null}

                {article.sources.length > 0 ? (
                  <aside
                    className="mt-8 border-t-2 border-(--nw-ink) pt-6 lg:mt-9"
                    id="sources"
                  >
                    <h2 className="font-display text-[22px] font-semibold lg:text-[26px]">
                      {t("sources")}
                    </h2>
                    <ol className="mt-3">
                      {article.sources.map((source, index) => (
                        <li
                          className="border-t border-(--nw-line) first:border-t-0"
                          key={source.url}
                        >
                          <a
                            className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-start gap-3 py-3"
                            href={source.url}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <span className="pt-0.5 text-[13px] font-bold text-(--nw-muted) tabular-nums">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[15px] leading-normal">
                              <span className="group-hover:text-(--nw-accent)">
                                {source.name}
                              </span>
                              <span className="mt-1 block text-[13.5px] leading-normal text-(--nw-muted)">
                                {source.supports[locale]}
                              </span>
                            </span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="mt-0.5 size-4 text-(--nw-sep)"
                              strokeWidth={1.75}
                            />
                          </a>
                        </li>
                      ))}
                    </ol>
                  </aside>
                ) : null}

                {relatedSpecies.length > 0 ? (
                  <div className="mt-8 space-y-3 xl:hidden">
                    {relatedSpecies.map((item) => (
                      <SpeciesCard
                        cover={getSpeciesCoverSrc(item) ?? null}
                        href={speciesHref(item, locale)}
                        key={item.id}
                        label={t("speciesProfile")}
                        name={item.commonName}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <aside className="sticky top-[100px] hidden flex-col gap-3 xl:flex">
              <div className="rounded-[24px] bg-(--nw-card) p-[22px]">
                <p className="mb-3.5 text-[14.5px] leading-[1.55] text-(--nw-soft)">
                  {emergencyText}
                </p>
                {callButton}
              </div>
              {relatedSpecies.map((item) => (
                <SpeciesCard
                  cover={getSpeciesCoverSrc(item) ?? null}
                  href={speciesHref(item, locale)}
                  key={item.id}
                  label={t("speciesProfile")}
                  name={item.commonName}
                />
              ))}
            </aside>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mx-auto max-w-[1440px] px-5 pt-4 pb-14 lg:px-[60px] lg:py-[88px]">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-[26px] leading-[1.1] font-semibold tracking-[-0.015em] lg:text-[36px]">
                {t("otherGuides")}
              </h2>
              <Link
                className="inline-flex shrink-0 items-center gap-2 text-[14px] font-semibold hover:text-(--nw-accent)"
                href={GUIDES_INDEX_PATHS.all}
              >
                {tIndex("all.chip")}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 text-(--nw-muted)"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
            <ul className="mt-6 grid gap-3 lg:mt-7 lg:grid-cols-2 lg:gap-4">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    className="group grid grid-cols-[112px_minmax(0,1fr)] items-center gap-4 rounded-[24px] bg-(--nw-card) p-3 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-[22px] lg:rounded-[28px] lg:p-3.5"
                    href={guideArticleHref(item)}
                  >
                    <span
                      className="relative block aspect-4/3 overflow-hidden rounded-[16px] bg-(--nw-cover) lg:rounded-[20px]"
                      style={
                        item.heroPosition
                          ? ({
                              "--hero-position": item.heroPosition,
                            } as CSSProperties)
                          : undefined
                      }
                    >
                      <CoverImage
                        alt={item.hero.alt[locale]}
                        className="object-cover object-(--hero-position,50%_50%) transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                        defer
                        sizes="(max-width: 1023px) 112px, 220px"
                        src={item.hero.src}
                      />
                    </span>
                    <span className="flex flex-col gap-1.5 pr-2.5 lg:gap-2.5">
                      <span className="text-[12px] font-semibold text-(--nw-accent) lg:text-[12.5px]">
                        {tNav(item.parentHub)}
                      </span>
                      <span className="font-display text-[16.5px] leading-[1.3] font-semibold group-hover:text-(--nw-accent) lg:text-[20px]">
                        {item.copy[locale].title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  );
}

function GuideArticleSectionView({
  anchor,
  article,
  index,
  locale,
  section,
}: {
  anchor: string;
  article: PublishedGuide;
  index: number;
  locale: AppLocale;
  section: GuideArticleSection;
}) {
  const image = section.image ? article.images?.[section.image] : undefined;

  return (
    <section aria-labelledby={anchor} className="pt-8 lg:pt-9">
      <h2
        className="mb-3.5 scroll-mt-28 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.012em] lg:mb-4 lg:text-[30px]"
        id={anchor}
      >
        <span className="mb-2 block text-[12.5px] font-bold text-(--nw-accent) tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        {section.heading}
      </h2>
      {section.paragraphs.map((paragraph) => (
        <p className={cn(BODY_TEXT, "mb-[18px] lg:mb-5")} key={paragraph}>
          <PhoneLinkedText>{paragraph}</PhoneLinkedText>
        </p>
      ))}
      {section.list ? (
        section.list.ordered ? (
          <NumberedSteps items={section.list.items} />
        ) : (
          <ul className="mb-6 list-disc pl-[22px] text-[16.5px] leading-[1.65] text-[#2a332d] lg:text-[18px] dark:text-(--nw-soft)">
            {section.list.items.map((item) => (
              <li className="mb-2.5 pl-1.5" key={item}>
                <PhoneLinkedText>{item}</PhoneLinkedText>
              </li>
            ))}
          </ul>
        )
      ) : null}
      {section.table ? (
        <div className="mb-6 overflow-x-auto">
          <table
            className={cn(
              "w-full border-collapse text-left",
              section.table.headers.length === 3 && "min-w-[560px]",
            )}
          >
            <thead>
              <tr>
                {section.table.headers.map((header) => (
                  <th
                    className="border-b border-(--nw-line) py-3 pr-4 text-[15px] leading-normal font-semibold"
                    key={header}
                    scope="col"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, cellIndex) => (
                    <td
                      className="border-b border-(--nw-line) py-3 pr-4 align-top text-[15px] leading-normal"
                      key={cellIndex}
                    >
                      <PhoneLinkedText>{cell}</PhoneLinkedText>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {image ? (
        <figure className="mt-1 mb-2">
          <span className="relative block h-[200px] overflow-hidden rounded-[22px] bg-(--nw-rule) lg:h-[400px]">
            <CoverImage
              alt={image.alt[locale]}
              className="object-cover object-[50%_40%]"
              defer
              sizes="(max-width: 1023px) calc(100vw - 40px), 700px"
              src={image.src}
            />
          </span>
          <GuideImageCredit image={image} locale={locale} />
        </figure>
      ) : null}
    </section>
  );
}

function GuideImageCredit({
  image,
  locale,
}: {
  image: GuideArticleImage;
  locale: AppLocale;
}) {
  if (!image.credit) return null;
  return (
    <figcaption className="mt-2 px-5 text-right text-[12px] text-(--nw-muted) lg:px-0">
      {image.creditUrl ? (
        <a href={image.creditUrl} rel="noopener noreferrer" target="_blank">
          {image.credit[locale]}
        </a>
      ) : (
        image.credit[locale]
      )}
      {image.license ? (
        <>
          {" · "}
          <a href={image.license.url} rel="noopener noreferrer" target="_blank">
            {image.license.name}
          </a>
        </>
      ) : null}
    </figcaption>
  );
}

function GuideQuickActions({
  actions,
  locale,
}: {
  actions: NonNullable<GuideArticleCopy["quickActions"]>;
  locale: AppLocale;
}) {
  return (
    <aside className="mb-2 rounded-[22px] bg-(--nw-card) p-5 lg:p-6">
      <h2 className="font-display text-[17px] font-semibold lg:text-[19px]">
        {actions.heading}
      </h2>
      {actions.links ? (
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
          {actions.links.map((link) => (
            <a
              className="font-semibold text-(--nw-accent) underline decoration-2 underline-offset-4"
              href={`#${guideArticleSectionAnchor(link.heading, locale)}`}
              key={link.heading}
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
      <ol className="mt-3">
        {actions.items.map((item, index) => (
          <li
            className="flex items-start gap-3.5 border-t border-(--nw-line-soft) py-3 text-[15px] leading-[1.55] first:border-t-0 lg:text-[16px]"
            key={item}
          >
            <span
              aria-hidden="true"
              className="inline-flex size-[30px] shrink-0 items-center justify-center rounded-[10px] bg-(--nw-surface) text-[13px] font-bold text-(--nw-accent)"
            >
              {index + 1}
            </span>
            <span className="pt-0.5">{item}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 border-l-4 border-(--nw-accent) pl-3 text-[14px] font-semibold">
        {actions.warning}
      </p>
    </aside>
  );
}

function guideReadMinutes(copy: GuideArticleCopy) {
  const texts: string[] = [copy.title, copy.intro ?? "", copy.summary];
  for (const section of copy.sections) {
    texts.push(section.heading, ...section.paragraphs);
    if (section.list) texts.push(...section.list.items);
    if (section.table) texts.push(...section.table.rows.flat());
  }
  for (const item of copy.faq) texts.push(item.question, item.answer);
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function NumberedSteps({ items }: { items: readonly string[] }) {
  return (
    <ol className="mt-1 mb-6 rounded-[22px] bg-(--nw-card) px-5 py-2 shadow-[0_1px_2px_rgba(14,20,17,0.04)] lg:px-6">
      {items.map((item, index) => (
        <li
          className="flex items-start gap-3.5 border-t border-(--nw-line-soft) py-3.5 text-[15.5px] leading-[1.55] first:border-t-0 lg:text-[16.5px]"
          key={item}
        >
          <span
            aria-hidden="true"
            className="inline-flex size-[30px] shrink-0 items-center justify-center rounded-[10px] bg-(--nw-surface) text-[13px] font-bold text-(--nw-accent)"
          >
            {index + 1}
          </span>
          <span className="pt-0.5">
            <PhoneLinkedText>{item}</PhoneLinkedText>
          </span>
        </li>
      ))}
    </ol>
  );
}

function SpeciesCard({
  cover,
  href,
  label,
  name,
}: {
  cover: null | string;
  href: ReturnType<typeof speciesHref>;
  label: string;
  name: string;
}) {
  return (
    <Link
      className="group flex items-center gap-3 rounded-[20px] bg-(--nw-card) py-2.5 pr-3.5 pl-2.5"
      href={href}
    >
      <span className="relative block size-[52px] shrink-0 overflow-hidden rounded-[14px] bg-(--nw-cover)">
        {cover ? (
          <CoverImage
            alt=""
            className="object-cover"
            defer
            sizes="52px"
            src={cover}
          />
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold group-hover:text-(--nw-accent)">
          {name}
        </span>
        <span className="block text-[12.5px] text-(--nw-muted)">{label}</span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 text-(--nw-muted)"
        strokeWidth={1.75}
      />
    </Link>
  );
}
