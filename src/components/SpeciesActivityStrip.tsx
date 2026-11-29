"use client";

import { useSyncExternalStore } from "react";

import type { ActivityMonthLevel } from "@/lib/speciesActivityMonths";

import { cn } from "@/lib/cn";
import { SITE_TIME_ZONE } from "@/lib/siteTime";

const NOW_CHIP_TONE: Record<ActivityMonthLevel, { chip: string; dot: string }> =
  {
    edge: {
      chip: "bg-card text-primary shadow-[inset_0_0_0_1.5px_var(--primary)]",
      dot: "shadow-[inset_0_0_0_1.5px_var(--primary)]",
    },
    off: {
      chip: "bg-surface text-muted-foreground",
      dot: "bg-muted-foreground",
    },
    on: { chip: "bg-primary/12 text-primary", dot: "bg-primary" },
  };

type SpeciesActivityStripProps = {
  ariaLabel: string;
  label: string;
  levels: ActivityMonthLevel[];
  monthLabels: string[];
  nowLabels: Record<ActivityMonthLevel, string>;
  range: string;
};

export function SpeciesActivityStrip({
  ariaLabel,
  label,
  levels,
  monthLabels,
  nowLabels,
  range,
}: SpeciesActivityStripProps) {
  const currentMonth = useSyncExternalStore(
    noopSubscribe,
    tbilisiMonth,
    () => null,
  );
  const nowLevel = currentMonth === null ? null : levels[currentMonth];

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2.5">
        <div className="max-w-full">
          <dt className="text-[11px] leading-relaxed font-medium tracking-[0.14em] wrap-break-word text-muted-foreground">
            {label}
          </dt>
          <dd className="mt-[7px] font-display text-[16px] leading-[1.3] font-semibold wrap-break-word text-foreground lg:mt-2 lg:text-[19px]">
            {range}
          </dd>
        </div>
        {nowLevel ? (
          <span
            className={cn(
              "inline-flex h-7 flex-none items-center gap-[7px] rounded-full px-[11px] text-[12px] font-semibold lg:h-[30px] lg:px-3 lg:text-[12.5px]",
              NOW_CHIP_TONE[nowLevel].chip,
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-[7px] rounded-full",
                NOW_CHIP_TONE[nowLevel].dot,
              )}
            />
            {nowLabels[nowLevel]}
          </span>
        ) : null}
      </div>
      <dd
        aria-label={ariaLabel}
        className="@container mt-3 block lg:mt-3.5"
        role="img"
      >
        <span className="grid grid-cols-6 gap-[3px] lg:gap-1 @min-[22rem]:grid-cols-12">
          {levels.map((level, month) => (
            <span
              className={cn(
                "flex h-[30px] min-w-0 items-center justify-center rounded-[9px] text-[11px] font-medium whitespace-nowrap lg:h-[34px] lg:rounded-[10px]",
                level === "on" && "bg-primary text-white dark:text-ink",
                level === "edge" &&
                  "bg-card text-primary shadow-[inset_0_0_0_1.5px_var(--primary)]",
                level === "off" && "bg-surface text-muted-foreground",
              )}
              key={monthLabels[month]}
            >
              {monthLabels[month]}
            </span>
          ))}
        </span>
      </dd>
    </>
  );
}

const TBILISI_MONTH = new Intl.DateTimeFormat("en", {
  month: "numeric",
  timeZone: SITE_TIME_ZONE,
});

function noopSubscribe() {
  return () => {};
}

function tbilisiMonth() {
  return Number(TBILISI_MONTH.format(new Date())) - 1;
}
