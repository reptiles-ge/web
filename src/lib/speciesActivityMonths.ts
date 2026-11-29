import type { SpeciesFieldRecord } from "@/data/speciesTypes";

export type ActivityMonthLevel = "edge" | "off" | "on";

export type SpeciesActivityMonths = {
  firstMonth: number;
  lastMonth: number;
  levels: ActivityMonthLevel[];
  records: number;
  yearRound: boolean;
};

export const ACTIVITY_MIN_RECORDS = 20;
export const ACTIVITY_CORE_SHARE = 0.05;

const MONTH_PATTERN = /^\d{4}-(\d{2})/;

export function getSpeciesActivityMonths(
  records: readonly Pick<SpeciesFieldRecord, "date">[],
): null | SpeciesActivityMonths {
  const counts = Array.from({ length: 12 }, () => 0);
  let total = 0;
  for (const record of records) {
    const month = recordMonth(record.date);
    if (month === null) continue;
    counts[month] = (counts[month] ?? 0) + 1;
    total += 1;
  }
  if (total < ACTIVITY_MIN_RECORDS) return null;

  const core = counts.map((count) => count / total >= ACTIVITY_CORE_SHARE);
  const span = coreSpan(core);
  const levels = counts.map((count, month): ActivityMonthLevel => {
    if (span.months.has(month)) return "on";
    return count > 0 ? "edge" : "off";
  });

  return {
    firstMonth: span.first,
    lastMonth: span.last,
    levels,
    records: total,
    yearRound: span.months.size === 12,
  };
}

export function recordMonth(date: string | undefined): null | number {
  const match = date ? MONTH_PATTERN.exec(date) : null;
  if (!match?.[1]) return null;
  const month = Number(match[1]) - 1;
  return month >= 0 && month < 12 ? month : null;
}

function coreSpan(core: boolean[]) {
  let gapStart = -1;
  let gapLength = 0;
  for (let start = 0; start < 12; start += 1) {
    if (core[start] || !core[(start + 11) % 12]) continue;
    let length = 0;
    while (length < 12 && !core[(start + length) % 12]) length += 1;
    if (length > gapLength) {
      gapLength = length;
      gapStart = start;
    }
  }

  if (gapStart === -1) {
    return { first: 0, last: 11, months: new Set(core.keys()) };
  }

  const first = (gapStart + gapLength) % 12;
  const last = (gapStart + 11) % 12;
  const months = new Set<number>();
  for (let offset = 0; offset < 12 - gapLength; offset += 1) {
    months.add((first + offset) % 12);
  }
  return { first, last, months };
}
