import type { CSSProperties } from "react";

import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { AppLocale } from "@/i18n/routing";

import { CoverImage } from "@/components/CoverImage";
import { Link } from "@/i18n/navigation";
import {
  GUIDE_AUDIENCE_IDS,
  type GuideAudienceId,
  GUIDES_INDEX_HEROES,
  GUIDES_INDEX_PATHS,
} from "@/lib/guidesIndex";

const CARD_IMAGE_POSITION: Record<GuideAudienceId, string> = {
  anglers: "37% 0",
  hikers: "52% 0",
  hunters: "54% 0",
};

export async function HomeGuides({ locale }: { locale: AppLocale }) {
  const [t, tIndex] = await Promise.all([
    getTranslations({ locale, namespace: "home.guides" }),
    getTranslations({ locale, namespace: "guidesIndex" }),
  ]);
  const allLink = (
    <>
      <span className="border-b border-foreground/30 pb-0.5 transition-colors group-hover:border-foreground">
        {t("all")}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-[15px]"
        strokeWidth={1.75}
      />
    </>
  );

  return (
    <section
      aria-labelledby="home-guides-title"
      className="bg-surface py-11 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="flex items-end justify-between gap-12">
          <h2
            className="font-display text-[30px] leading-[1.15] font-semibold tracking-[-0.012em] text-foreground lg:text-[44px] lg:leading-[1.1]"
            id="home-guides-title"
          >
            {t("title")}
          </h2>
          <Link
            className="group hidden items-center gap-1.5 pb-1.5 text-[14px] font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex"
            href={GUIDES_INDEX_PATHS.all}
          >
            {allLink}
          </Link>
        </div>

        <ul
          className="no-scrollbar -mx-6 mt-6 flex snap-x snap-proximity scroll-px-6 gap-4 overflow-x-auto px-6 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0"
          data-defer-images=""
        >
          {GUIDE_AUDIENCE_IDS.map((audience) => (
            <li
              className="w-[300px] shrink-0 snap-start lg:w-auto lg:min-w-0"
              key={audience}
            >
              <Link
                className="group block text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                href={GUIDES_INDEX_PATHS[audience]}
              >
                <span
                  className="relative block h-80 overflow-hidden rounded-[28px] bg-ink lg:h-[480px] lg:rounded-[32px]"
                  style={
                    {
                      "--guide-card-position": CARD_IMAGE_POSITION[audience],
                    } as CSSProperties
                  }
                >
                  <span className="absolute inset-x-0 top-0 block h-[122%] origin-[50%_40%] transition-transform duration-700 ease-in-out group-hover:scale-[1.03] motion-reduce:transition-none">
                    <CoverImage
                      alt={tIndex(`${audience}.heroAlt`)}
                      className="object-cover object-(--guide-card-position)"
                      defer
                      sizes="(max-width: 1023px) 300px, 440px"
                      src={GUIDES_INDEX_HEROES[audience].src}
                    />
                  </span>
                </span>
                <h3 className="mx-1 mt-[18px] font-display text-[22px] leading-[1.2] font-semibold transition-colors group-hover:text-primary motion-reduce:transition-none lg:mx-1.5 lg:mt-6 lg:text-[28px]">
                  {tIndex(`${audience}.chip`)}
                </h3>
                <p className="mx-1 mt-2 text-[15px] leading-[1.6] text-muted-foreground lg:mx-1.5 lg:mt-2.5 lg:max-w-[380px] lg:text-[16px] lg:leading-[1.65]">
                  {t(audience)}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          href={GUIDES_INDEX_PATHS.all}
        >
          {allLink}
        </Link>
      </div>
    </section>
  );
}
