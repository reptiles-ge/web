import { describe, expect, it } from "vitest";

import type { GuideArticleSummary } from "@/lib/guideArticlesApi";

import { pathnames } from "@/i18n/pathnames";
import {
  GUIDE_AUDIENCE_GUIDE_IDS,
  GUIDE_AUDIENCE_IDS,
  GUIDES_INDEX_PATHS,
  GUIDES_INDEX_VIEWS,
  guidesForView,
  isGuidesIndexPath,
} from "@/lib/guidesIndex";

import { getGuideArticles } from "../../tests/fixtures/guideArticles";

const guides = getGuideArticles() as unknown as GuideArticleSummary[];

describe("guides index", () => {
  it("lists every published guide once in the all view", () => {
    const ids = guidesForView(guides, "all").map((guide) => guide.id);
    expect(ids.toSorted()).toEqual(guides.map((guide) => guide.id).toSorted());
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe("snake-bite");
  });

  it("appends guides missing from the curated order, newest first", () => {
    const base = guides[0] as GuideArticleSummary;
    const older = { ...base, id: "zz-older", publishedAt: "2026-01-01" };
    const newer = { ...base, id: "zz-newer", publishedAt: "2026-12-01" };
    const ids = guidesForView([...guides, older, newer], "all").map(
      (guide) => guide.id,
    );
    expect(ids.slice(-2)).toEqual(["zz-newer", "zz-older"]);
  });

  it("adds new fish guides for anglers without changing the other audiences", () => {
    const base = guides[0] as GuideArticleSummary;
    const fish = { ...base, parentHub: "fish" as const };
    const catalog = [
      { ...fish, id: "older", publishedAt: "2026-01-01" },
      { ...fish, id: "fishing-rules" },
      { ...base, id: "other", parentHub: "snakes" as const },
      { ...fish, id: "newer", publishedAt: "2026-12-01" },
    ];
    expect(guidesForView(catalog, "anglers").map((guide) => guide.id)).toEqual([
      "fishing-rules",
      "newer",
      "older",
    ]);
    expect(guidesForView(catalog, "hikers")).toEqual([]);
    expect(guidesForView(catalog, "hunters")).toEqual([]);
  });

  it("only lists existing guides for each audience, in the curated order", () => {
    // The trail guide was published after the migration used by the fixture.
    const catalog = [
      ...guides,
      {
        ...(guides[0] as GuideArticleSummary),
        id: "gvelis-nakbeni-mtashi",
        parentHub: "snakes" as const,
      },
    ];
    const known = new Set(catalog.map((guide) => guide.id));
    for (const audience of GUIDE_AUDIENCE_IDS) {
      for (const id of GUIDE_AUDIENCE_GUIDE_IDS[audience]) {
        expect(known.has(id), `${audience}: ${id}`).toBe(true);
      }
      expect(guidesForView(catalog, audience).map((guide) => guide.id)).toEqual(
        GUIDE_AUDIENCE_GUIDE_IDS[audience],
      );
    }
    expect(guidesForView(catalog, "hikers")[0]?.id).toBe(
      "gvelis-nakbeni-mtashi",
    );
    expect(
      guidesForView(
        guides.filter((guide) => guide.id !== "tick-bite"),
        "hunters",
      ).map((guide) => guide.id),
    ).toEqual(["snake-bite", "gyurza-bite"]);
  });

  it("uses manual choices across groups, including an explicit empty list", () => {
    const base = guides[0] as GuideArticleSummary;
    const custom = {
      ...base,
      audiences: ["anglers", "hikers"],
      id: "new-trail-guide",
      parentHub: "snakes",
    } as const;
    const catalog = [
      custom,
      { ...base, audiences: [], id: "tick-bite" },
      {
        ...base,
        audiences: [],
        id: "fishing-rules",
        parentHub: "fish" as const,
      },
    ];
    expect(guidesForView(catalog, "hikers")).toEqual([custom]);
    expect(guidesForView(catalog, "anglers")).toEqual([custom]);
    expect(guidesForView(catalog, "hunters")).toEqual([]);
    expect(guidesForView(catalog, "all")).toHaveLength(3);
  });

  it("has a localized pathname for every view", () => {
    for (const view of GUIDES_INDEX_VIEWS) {
      expect(pathnames).toHaveProperty(GUIDES_INDEX_PATHS[view]);
      expect(isGuidesIndexPath(GUIDES_INDEX_PATHS[view])).toBe(true);
    }
    expect(isGuidesIndexPath("/guides/snake-bite")).toBe(false);
  });
});
