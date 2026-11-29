import { describe, expect, it } from "vitest";

import {
  ACTIVITY_MIN_RECORDS,
  getSpeciesActivityMonths,
  recordMonth,
} from "@/lib/speciesActivityMonths";

function records(counts: Record<number, number>) {
  return Object.entries(counts).flatMap(([month, count]) =>
    Array.from({ length: count }, (_, day) => ({
      date: `2020-${String(Number(month) + 1).padStart(2, "0")}-${String((day % 28) + 1).padStart(2, "0")}`,
    })),
  );
}

describe("recordMonth", () => {
  it("reads the month of a full or partial date", () => {
    expect(recordMonth("2012-05-16")).toBe(4);
    expect(recordMonth("1947-10")).toBe(9);
  });

  it("ignores missing and malformed dates", () => {
    expect(recordMonth(undefined)).toBeNull();
    expect(recordMonth("")).toBeNull();
    expect(recordMonth("2012")).toBeNull();
    expect(recordMonth("2012-13-01")).toBeNull();
    expect(recordMonth("May 2012")).toBeNull();
  });
});

describe("getSpeciesActivityMonths", () => {
  it("needs enough dated records", () => {
    expect(
      getSpeciesActivityMonths(records({ 4: ACTIVITY_MIN_RECORDS - 1 })),
    ).toBeNull();
    expect(
      getSpeciesActivityMonths([
        ...records({ 4: ACTIVITY_MIN_RECORDS - 1 }),
        { date: undefined },
        { date: "unknown" },
      ]),
    ).toBeNull();
  });

  it("fills the season and outlines the stray months (giurza)", () => {
    const activity = getSpeciesActivityMonths(
      records({ 2: 1, 3: 6, 4: 29, 5: 2, 6: 2, 7: 15, 8: 17, 9: 1, 10: 1 }),
    );
    expect(activity).toMatchObject({
      firstMonth: 3,
      lastMonth: 8,
      records: 74,
      yearRound: false,
    });
    expect(activity?.levels).toEqual([
      "off",
      "off",
      "edge",
      "on",
      "on",
      "on",
      "on",
      "on",
      "on",
      "edge",
      "edge",
      "off",
    ]);
  });

  it("keeps a migrant's season (hoopoe)", () => {
    const activity = getSpeciesActivityMonths(
      records({ 2: 23, 3: 51, 4: 53, 5: 37, 6: 22, 7: 44, 8: 23, 9: 1 }),
    );
    expect(activity).toMatchObject({ firstMonth: 2, lastMonth: 8 });
    expect(activity?.levels[9]).toBe("edge");
    expect(activity?.levels[0]).toBe("off");
  });

  it("wraps a winter season across the new year", () => {
    const activity = getSpeciesActivityMonths(
      records({ 0: 20, 1: 15, 5: 1, 10: 10, 11: 20 }),
    );
    expect(activity).toMatchObject({ firstMonth: 10, lastMonth: 1 });
    expect(activity?.levels).toEqual([
      "on",
      "on",
      "off",
      "off",
      "off",
      "edge",
      "off",
      "off",
      "off",
      "off",
      "on",
      "on",
    ]);
  });

  it("marks a year-round species", () => {
    const activity = getSpeciesActivityMonths(
      records(Object.fromEntries(Array.from({ length: 12 }, (_, m) => [m, 5]))),
    );
    expect(activity?.yearRound).toBe(true);
    expect(activity?.levels.every((level) => level === "on")).toBe(true);
  });
});
