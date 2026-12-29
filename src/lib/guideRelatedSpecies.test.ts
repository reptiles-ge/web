import { describe, expect, it } from "vitest";

import type { SpeciesSummary } from "@/data/speciesTypes";

import { guideRelatedSpecies } from "@/lib/guideRelatedSpecies";

const catalog = [
  { id: "macrovipera-lebetina" },
  { id: "vipera-dinniki" },
  { id: "natrix-natrix" },
] as SpeciesSummary[];

describe("guideRelatedSpecies", () => {
  it("keeps the related species order and drops unknown ids", () => {
    expect(
      guideRelatedSpecies(
        {
          relatedSpeciesIds: [
            "vipera-dinniki",
            "missing",
            "macrovipera-lebetina",
          ],
        },
        catalog,
      ).map((item) => item.id),
    ).toEqual(["vipera-dinniki", "macrovipera-lebetina"]);
  });

  it("falls back to the profile species when no related species are set", () => {
    expect(
      guideRelatedSpecies(
        { profileSpeciesIds: ["natrix-natrix"], relatedSpeciesIds: [] },
        catalog,
      ).map((item) => item.id),
    ).toEqual(["natrix-natrix"]);
    expect(guideRelatedSpecies({}, catalog)).toEqual([]);
  });
});
