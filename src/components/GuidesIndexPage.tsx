import type { CSSProperties } from "react";

import { ArrowRight, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { AppLocale } from "@/i18n/routing";

import { CoverImage } from "@/components/CoverImage";
import { GuidesIndexBrowser } from "@/components/GuidesIndexBrowser";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { guideArticleHref } from "@/lib/guideArticleHref";
import { type GuideArticleSummary } from "@/lib/guideArticlesApi";
import {
  GUIDES_INDEX_HEROES,
  GUIDES_INDEX_PATHS,
  GUIDES_INDEX_VIEWS,
  guidesForView,
  type GuidesIndexView,
} from "@/lib/guidesIndex";

type Props = {
  guides: readonly GuideArticleSummary[];
  locale: AppLocale;
  view: GuidesIndexView;
};

export async function GuidesIndexPage({ guides, locale, view }: Props) {
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "guidesIndex" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);
  const hero = GUIDES_INDEX_HEROES[view];
  const isAll = view === "all";
  const list = guidesForView(guides, view);
  const lineBreak = {
    br: () => (
      <>
        {" "}
        <br />
      </>
    ),
  };

  return (
    <div className="overflow-hidden bg-background text-foreground lg:overflow-visible">
      <section className="relative h-[540px] overflow-hidden bg-ink text-white lg:h-[560px]">
        <div className="absolute inset-x-0 top-0 h-[420px] overflow-hidden lg:inset-y-0 lg:left-auto lg:h-auto lg:w-full">
          <div
            className={cn(
              "absolute inset-x-0 top-0 h-(--guides-hero-mobile-height) lg:inset-y-0 lg:h-full",
              !isAll && "lg:left-auto lg:w-[1240px]",
            )}
            style={
              {
                "--guides-hero-desktop": hero.desktopPosition,
                "--guides-hero-mobile": hero.mobilePosition,
                "--guides-hero-mobile-height": hero.mobileImageHeight,
              } as CSSProperties
            }
          >
            <CoverImage
              alt={t(`${view}.heroAlt`)}
              className="object-cover object-(--guides-hero-mobile) lg:object-(--guides-hero-desktop)"
              priority
              sizes={isAll ? "100vw" : "(max-width: 1023px) 100vw, 1240px"}
              src={hero.src}
            />
            {isAll ? null : (
              <div className="pointer-events-none absolute inset-y-0 left-[-200px] hidden w-[900px] bg-[linear-gradient(90deg,#0e1411_0%,#0e1411_23%,rgba(14,20,17,0.78)_42%,rgba(14,20,17,0.42)_66%,rgba(14,20,17,0)_100%)] lg:block" />
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[170px] bg-[linear-gradient(0deg,#0e1411_0%,rgba(14,20,17,0.72)_34%,rgba(14,20,17,0.26)_70%,rgba(14,20,17,0)_100%)] lg:hidden" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[130px] bg-[linear-gradient(180deg,rgba(14,20,17,0.72)_0%,rgba(14,20,17,0)_100%)] lg:hidden" />
        </div>
        {isAll ? (
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-[linear-gradient(90deg,rgba(14,20,17,0.62)_0%,rgba(14,20,17,0.4)_50%,rgba(14,20,17,0)_100%)] lg:block" />
        ) : (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[220px] bg-[linear-gradient(0deg,rgba(14,20,17,0.7)_0%,rgba(14,20,17,0)_100%)] lg:block" />
          </>
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[150px] bg-[linear-gradient(180deg,rgba(14,20,17,0.8)_0%,rgba(14,20,17,0)_100%)] lg:block" />

        <div className="relative mx-auto h-full max-w-[1440px]">
          <div className="absolute inset-x-6 bottom-7 lg:right-auto lg:bottom-[60px] lg:left-[60px] lg:w-[760px]">
            <nav aria-label={tNav("breadcrumbAria")} className="sr-only">
              <Link
                className="text-white/78 transition-colors hover:text-white"
                href="/"
              >
                {t("breadcrumbHome")}
              </Link>
              <span aria-hidden="true">/</span>
              {isAll ? (
                <span aria-current="page" className="text-white">
                  {t("breadcrumbGuides")}
                </span>
              ) : (
                <>
                  <Link
                    className="text-white/78 transition-colors hover:text-white"
                    href={GUIDES_INDEX_PATHS.all}
                  >
                    {t("breadcrumbGuides")}
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page" className="text-white">
                    {t(`${view}.chip`)}
                  </span>
                </>
              )}
            </nav>
            <h1
              className={cn(
                "font-display text-[35px] leading-[1.06] font-semibold tracking-[-0.01em] lg:tracking-[-0.012em]",
                isAll
                  ? "lg:text-[68px] lg:leading-[1.04]"
                  : "lg:text-[60px] lg:leading-[1.08]",
              )}
            >
              {t.rich(`${view}.title`, lineBreak)}
            </h1>
            <p className="mt-3 text-[15px] leading-[1.6] text-white/76 lg:mt-5 lg:max-w-[480px] lg:text-[16.5px]">
              {t(`${view}.subtitle`)}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/8 bg-[#151c18] py-3.5 text-white lg:py-0">
        <div className="mx-auto flex max-w-[1440px] items-center gap-3.5 px-6 lg:min-h-[68px] lg:gap-[18px] lg:px-[60px]">
          <a
            aria-label={t("emergencyCall")}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-destructive pr-4 pl-[13px] text-[15px] font-semibold tracking-[0.02em] text-white transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-[38px]"
            href="tel:112"
          >
            <Phone aria-hidden="true" className="size-[15px]" strokeWidth={2} />
            112
          </a>
          <p className="text-[13.5px] leading-[1.45] text-white/80 lg:text-[15px]">
            {t("emergencyQuestion")}{" "}
            <strong className="font-semibold text-white">
              {t("emergencyAction")}
            </strong>
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1440px] pt-5 pb-11 lg:px-[60px] lg:pt-7 lg:pb-[72px]">
        <GuidesIndexBrowser
          chips={
            <nav
              aria-label={t("filterLabel")}
              className="no-scrollbar flex gap-2 overflow-x-auto px-6 py-0.5 lg:overflow-visible lg:p-0"
            >
              {GUIDES_INDEX_VIEWS.map((item) => {
                const active = item === view;
                const count = guidesForView(guides, item).length;
                return (
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-transparent px-[18px] text-[14px] font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(14,20,17,0.05)] hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary",
                      active
                        ? "bg-foreground text-background"
                        : "bg-white text-foreground dark:bg-card",
                    )}
                    href={GUIDES_INDEX_PATHS[item]}
                    key={item}
                  >
                    {t(`${item}.chip`)}
                    <small
                      className={cn(
                        "text-[12.5px]",
                        active ? "text-background/74" : "text-muted-foreground",
                      )}
                    >
                      {count}
                    </small>
                  </Link>
                );
              })}
            </nav>
          }
          emptyLabel={t("empty")}
          key={view}
          resetLabel={t("showAll")}
          rows={list.map((guide) => ({
            id: guide.id,
            node: (
              <Link
                className="group flex items-center gap-4 border-t border-border py-3.5 text-foreground lg:gap-9 lg:py-[22px]"
                href={guideArticleHref(guide)}
              >
                <span
                  className="relative block size-28 shrink-0 overflow-hidden rounded-[22px] bg-ink lg:h-[156px] lg:w-[232px] lg:rounded-[26px]"
                  style={
                    guide.heroPosition
                      ? ({
                          "--hero-position": guide.heroPosition,
                        } as CSSProperties)
                      : undefined
                  }
                >
                  <CoverImage
                    alt={guide.hero.alt[locale]}
                    className="object-cover object-(--hero-position,50%_50%) transition-transform duration-800 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                    defer
                    sizes="(max-width: 1023px) 112px, 232px"
                    src={guide.hero.src}
                  />
                </span>
                <span className="block min-w-0 flex-1">
                  <span className="block text-[12.5px] text-muted-foreground lg:hidden">
                    {tNav(guide.parentHub)}
                  </span>
                  <strong className="mt-[5px] block font-display text-[16.5px] leading-[1.32] font-semibold transition-colors group-hover:text-primary lg:mt-0 lg:max-w-[720px] lg:text-[23px] lg:leading-[1.28] lg:tracking-[-0.006em]">
                    {guide.copy[locale].title}
                  </strong>
                  <span className="mt-2 hidden max-w-[700px] text-[15.5px] leading-[1.55] text-muted-foreground lg:block">
                    {guide.copy[locale].description}
                  </span>
                </span>
                <span className="hidden w-[130px] shrink-0 text-[14px] text-muted-foreground lg:block">
                  {tNav(guide.parentHub)}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="hidden size-[18px] shrink-0 transition-transform duration-250 group-hover:translate-x-1 motion-reduce:transition-none lg:block"
                  strokeWidth={1.75}
                />
              </Link>
            ),
            text: [
              guide.copy[locale].title,
              guide.copy[locale].description,
              tNav(guide.parentHub),
            ].join(" "),
          }))}
          searchable={isAll}
          searchLabel={t("searchLabel")}
        />
        {view === "all" ? null : (
          <section
            aria-labelledby="guides-about"
            className="mt-10 max-w-[760px] px-6 lg:mt-14 lg:px-0"
          >
            <h2
              className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.01em] lg:text-[28px]"
              id="guides-about"
            >
              {t(`${view}.aboutTitle`)}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-muted-foreground lg:mt-4 lg:text-[17px]">
              {t(`${view}.about`)}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
