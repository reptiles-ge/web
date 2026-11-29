import { getTranslations } from "next-intl/server";

import type { DangerLevel, SpeciesStat } from "@/data/species";
import type { AppLocale } from "@/i18n/routing";
import type { SpeciesActivityMonths } from "@/lib/speciesActivityMonths";

import { SpeciesActivityStrip } from "@/components/SpeciesActivityStrip";
import { SpeciesPageStats } from "@/components/SpeciesPageStats";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { dangerPageHref } from "@/lib/dangerLevels";
import { isSizeStatLabel } from "@/lib/speciesContent";
import {
  getSpeciesFactVisual,
  IUCN_SCALE,
  type SpeciesFactVisual,
} from "@/lib/speciesFactVisuals";
import { SPECIES_SECTION_IDS } from "@/lib/toc";

type FactTile =
  | {
      activity: SpeciesActivityMonths;
      kind: "activity";
      wide: true;
    }
  | {
      kind: "stat";
      stat: SpeciesStat;
      visual: null | SpeciesFactVisual;
      wide: boolean;
    };

type SpeciesProfileFactsProps = {
  activity?: null | SpeciesActivityMonths;
  danger?: DangerLevel;
  dangerValue: null | string;
  displayStats: SpeciesStat[];
  linkDangerStats: boolean;
  locale: AppLocale;
  publishedAt?: string;
  speciesId: string;
  stats: SpeciesStat[];
  updatedAt?: string;
  views: number;
};

const LONG_MONTH = { month: "long", timeZone: "UTC" } as const;
const SHORT_MONTH = { month: "short", timeZone: "UTC" } as const;

const MONTH_FORMATS: Record<
  AppLocale,
  { long: Intl.DateTimeFormat; short: Intl.DateTimeFormat }
> = {
  en: {
    long: new Intl.DateTimeFormat("en", LONG_MONTH),
    short: new Intl.DateTimeFormat("en", SHORT_MONTH),
  },
  ka: {
    long: new Intl.DateTimeFormat("ka", LONG_MONTH),
    short: new Intl.DateTimeFormat("ka", SHORT_MONTH),
  },
  ru: {
    long: new Intl.DateTimeFormat("ru", LONG_MONTH),
    short: new Intl.DateTimeFormat("ru", SHORT_MONTH),
  },
  tr: {
    long: new Intl.DateTimeFormat("tr", LONG_MONTH),
    short: new Intl.DateTimeFormat("tr", SHORT_MONTH),
  },
};

const DESKTOP_COLUMNS = 4;
const DESKTOP_SPAN = [
  "",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-4",
];

export async function SpeciesProfileFacts({
  activity = null,
  danger,
  dangerValue,
  displayStats,
  linkDangerStats,
  locale,
  publishedAt,
  speciesId,
  stats,
  updatedAt,
  views,
}: SpeciesProfileFactsProps) {
  const t = await getTranslations({ locale, namespace: "profile" });
  const tiles = factTiles(displayStats, locale, activity);

  if (tiles.length === 0) return null;

  return (
    <div className="min-w-0">
      {tiles.length > 0 ? (
        <section>
          <div className="flex items-baseline justify-between gap-3 px-6 pt-7 pb-3 lg:p-0">
            <h2
              className="min-w-0 text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase lg:sr-only"
              id={SPECIES_SECTION_IDS.atAGlance}
            >
              {t("atAGlanceTitle")}
            </h2>
            <SpeciesPageStats
              className="lg:hidden"
              compact
              locale={locale}
              publishedAt={publishedAt}
              updatedAt={updatedAt}
              views={views}
            />
          </div>
          <dl className="grid grid-cols-2 gap-2 px-4 lg:h-full lg:grid-cols-4 lg:gap-4 lg:px-0">
            {tiles.map((tile, index) => (
              <div
                className={cn(
                  "min-w-0 rounded-[22px] bg-card px-4 pt-[15px] pb-4 shadow-[0_1px_2px_rgba(14,20,17,0.04)] lg:rounded-[26px] lg:px-[22px] lg:py-5 lg:shadow-[0_16px_40px_rgba(14,20,17,0.06)]",
                  tileSpan(tiles, index),
                )}
                key={tile.kind === "stat" ? tile.stat.label : tile.kind}
              >
                {tile.kind === "activity" ? (
                  <ActivityTile activity={tile.activity} locale={locale} />
                ) : (
                  <>
                    <dt className="text-[11px] leading-relaxed font-medium tracking-[0.14em] wrap-break-word text-muted-foreground">
                      {tile.stat.label}
                    </dt>
                    <dd className="mt-[7px] font-display text-[16px] leading-[1.3] font-semibold wrap-break-word text-foreground lg:mt-2 lg:text-[19px]">
                      <span>
                        <SpeciesProfileStatValue
                          danger={danger}
                          dangerValue={dangerValue}
                          linkDangerStats={linkDangerStats}
                          value={
                            tile.visual?.kind === "iucn" &&
                            tile.visual.statusCode
                              ? t(`iucnStatus.${tile.visual.statusCode}`)
                              : tile.stat.value
                          }
                        />
                      </span>
                      {tile.visual ? <FactVisual visual={tile.visual} /> : null}
                    </dd>
                  </>
                )}
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </div>
  );
}

async function ActivityTile({
  activity,
  locale,
}: {
  activity: SpeciesActivityMonths;
  locale: AppLocale;
}) {
  const t = await getTranslations({ locale, namespace: "profile" });
  const { long: longMonth, short: shortMonth } = MONTH_FORMATS[locale];
  const monthDate = (month: number) => new Date(Date.UTC(2026, month, 1));
  const range = activity.yearRound
    ? t("activityYearRound")
    : t("activityRange", {
        first: longMonth.format(monthDate(activity.firstMonth)),
        last: longMonth.format(monthDate(activity.lastMonth)),
      });

  return (
    <SpeciesActivityStrip
      ariaLabel={t("activityAria", { range })}
      label={t("activityLabel")}
      levels={activity.levels}
      monthLabels={activity.levels.map((_, month) =>
        shortMonth.format(monthDate(month)).replace(/\.$/, ""),
      )}
      nowLabels={{
        edge: t("activityNowEdge"),
        off: t("activityNowOff"),
        on: t("activityNowOn"),
      }}
      range={range}
    />
  );
}

function factTiles(
  stats: SpeciesStat[],
  locale: AppLocale,
  activity: null | SpeciesActivityMonths,
): FactTile[] {
  const tiles = stats.map((stat): FactTile => {
    const visual = getSpeciesFactVisual(stat, locale);
    return {
      kind: "stat",
      stat,
      visual,
      wide: visual?.kind === "range" && isSizeStatLabel(stat.label),
    };
  });
  return [
    ...tiles.filter((tile) => tile.wide),
    ...(activity ? [{ activity, kind: "activity", wide: true } as const] : []),
    ...tiles.filter((tile) => !tile.wide),
  ];
}

function FactVisual({ visual }: { visual: SpeciesFactVisual }) {
  if (visual.kind === "iucn") {
    return (
      <span aria-hidden="true" className="mt-2.5 flex gap-[3px] lg:mt-3">
        {IUCN_SCALE.map((code) => (
          <span
            className={cn(
              "flex h-[22px] flex-1 items-center justify-center rounded-[7px] font-sans text-[10px] font-semibold lg:h-[26px] lg:text-[11px]",
              visual.codes.includes(code)
                ? iucnTone(code)
                : "bg-surface text-muted-foreground",
            )}
            key={code}
          >
            {code}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="mt-3 block lg:mt-3.5">
      <span className="relative block h-1.5 overflow-hidden rounded-full bg-surface lg:h-2">
        <span
          className="absolute inset-y-0 rounded-full bg-primary"
          style={{
            left: `${visual.start * 100}%`,
            width: `${Math.max((visual.end - visual.start) * 100, 3)}%`,
          }}
        />
      </span>
      <span className="mt-1.5 flex justify-between font-sans text-[10.5px] font-normal text-muted-foreground tabular-nums">
        <span>0</span>
        <span>{visual.scaleLabel}</span>
      </span>
    </span>
  );
}

function iucnTone(code: (typeof IUCN_SCALE)[number]) {
  if (code === "LC") return "bg-primary text-white dark:text-ink";
  if (code === "NT" || code === "VU") return "bg-gold text-white";
  return "bg-destructive text-white";
}

function SpeciesProfileStatValue({
  danger,
  dangerValue,
  linkDangerStats,
  value,
}: {
  danger?: DangerLevel;
  dangerValue: null | string;
  linkDangerStats: boolean;
  value: string;
}) {
  if (linkDangerStats && dangerValue && value === dangerValue) {
    return (
      <Link
        className="tap-target transition-colors hover:text-primary"
        href={dangerPageHref(danger)}
      >
        {value}
      </Link>
    );
  }

  return value;
}

function tileSpan(tiles: FactTile[], index: number) {
  const tile = tiles[index];
  if (tile?.wide) return "col-span-2";
  if (index < tiles.length - 1) return "";

  const singles = tiles.filter((item) => !item.wide).length;
  const used = tiles.reduce((sum, item) => sum + (item.wide ? 2 : 1), 0) - 1;
  const rest = DESKTOP_COLUMNS - (used % DESKTOP_COLUMNS);
  return cn(singles % 2 === 1 && "col-span-2", DESKTOP_SPAN[rest]);
}
