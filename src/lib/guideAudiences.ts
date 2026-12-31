export const GUIDE_AUDIENCE_IDS = ["hikers", "anglers", "hunters"] as const;

export type GuideAudienceId = (typeof GUIDE_AUDIENCE_IDS)[number];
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

// Missing metadata keeps the historical defaults. An explicit [] opts out.
export function guideAudiences(guide: {
  audiences?: readonly GuideAudienceId[];
  id: string;
  parentHub: string;
}): readonly GuideAudienceId[] {
  return (
    guide.audiences ??
    GUIDE_AUDIENCE_IDS.filter((audience) =>
      audience === "anglers"
        ? guide.parentHub === "fish"
        : GUIDE_AUDIENCE_GUIDE_IDS[audience].includes(guide.id),
    )
  );
}
