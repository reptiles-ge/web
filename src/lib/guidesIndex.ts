import type { GuideArticleSummary } from "@/lib/guideArticlesApi";

export const GUIDE_AUDIENCE_IDS = ["hikers", "anglers", "hunters"] as const;

export type GuideAudienceId = (typeof GUIDE_AUDIENCE_IDS)[number];
export type GuidesIndexView = "all" | GuideAudienceId;

export const GUIDES_INDEX_VIEWS: readonly GuidesIndexView[] = [
  "all",
  ...GUIDE_AUDIENCE_IDS,
];

export const GUIDES_INDEX_PATHS = {
  all: "/guides",
  anglers: "/guides/anglers",
  hikers: "/guides/hikers",
  hunters: "/guides/hunters",
} as const satisfies Record<GuidesIndexView, string>;

export const GUIDE_AUDIENCE_GUIDE_IDS: Record<
  GuideAudienceId,
  readonly string[]
> = {
  anglers: [
    "fishing-rules",
    "fishing-calendar",
    "carp-fishing",
    "venomous-fish",
  ],
  hikers: [
    "gvelis-nakbeni-mtashi",
    "snake-bite",
    "tick-bite",
    "gyurza-bite",
    "scorpion-sting",
  ],
  hunters: ["tick-bite", "snake-bite", "gyurza-bite"],
};

const GUIDES_INDEX_ORDER = [
  "snake-bite",
  "bat-in-house",
  "wasp-nest",
  "snakes-in-yard",
  "mosquitoes-at-home",
  "scorpion-in-house",
  "gyurza-bite",
  "fleas-in-house",
  "spider-in-house",
  "cockroaches-at-home",
  "scorpion-sting",
  "clothes-moth",
  "fishing-rules",
  "tick-bite",
  "mouse-in-house",
  "hedgehog-in-winter",
  "bed-bugs-at-home",
  "ants-in-house",
  "ladybirds-in-house",
  "stink-bug-in-house",
  "venomous-fish",
  "carp-fishing",
  "fishing-calendar",
];

export type GuidesIndexHero = {
  desktopPosition: string;
  height: number;
  mobileImageHeight: string;
  mobilePosition: string;
  src: string;
  width: number;
};

export const GUIDES_INDEX_HEROES: Record<GuidesIndexView, GuidesIndexHero> = {
  all: {
    desktopPosition: "50% 72%",
    height: 822,
    mobileImageHeight: "100%",
    mobilePosition: "92% 50%",
    src: "https://cdn.reptiles.ge/images/guides/guides-hub-all.jpg",
    width: 1914,
  },
  anglers: {
    desktopPosition: "50% 30%",
    height: 1024,
    mobileImageHeight: "118%",
    mobilePosition: "37% 0",
    src: "https://cdn.reptiles.ge/images/guides/guides-hub-anglers.jpg",
    width: 1536,
  },
  hikers: {
    desktopPosition: "50% 5%",
    height: 1024,
    mobileImageHeight: "118%",
    mobilePosition: "51% 0",
    src: "https://cdn.reptiles.ge/images/guides/guides-hub-hikers.jpg",
    width: 1536,
  },
  hunters: {
    desktopPosition: "50% 0%",
    height: 1024,
    mobileImageHeight: "118%",
    mobilePosition: "54% 0",
    src: "https://cdn.reptiles.ge/images/guides/guides-hub-hunters.jpg",
    width: 1536,
  },
};

export function guidesForView(
  guides: readonly GuideArticleSummary[],
  view: GuidesIndexView,
): GuideArticleSummary[] {
  const candidates =
    view === "anglers"
      ? guides.filter((guide) => guide.parentHub === "fish")
      : guides;
  const order =
    view === "all" ? GUIDES_INDEX_ORDER : GUIDE_AUDIENCE_GUIDE_IDS[view];
  const byId = new Map(candidates.map((guide) => [guide.id, guide]));
  const ordered = order.flatMap((id) => {
    const guide = byId.get(id);
    return guide ? [guide] : [];
  });
  if (view !== "all" && view !== "anglers") return ordered;

  const listed = new Set(order);
  const added = candidates
    .filter((guide) => !listed.has(guide.id))
    .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return [...ordered, ...added];
}

export function isGuidesIndexPath(pathname: string) {
  return Object.values(GUIDES_INDEX_PATHS).some((path) => path === pathname);
}
