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

type Guide = {
  audiences?: readonly GuideAudienceId[];
  id: string;
  parentHub: string;
};

const defaultIds = {
  hikers: new Set(GUIDE_AUDIENCE_GUIDE_IDS.hikers),
  hunters: new Set(GUIDE_AUDIENCE_GUIDE_IDS.hunters),
};

export function guideAudiences(guide: Guide) {
  return GUIDE_AUDIENCE_IDS.filter((id) => hasGuideAudience(guide, id));
}

// Missing metadata keeps the historical defaults. An explicit [] opts out.
export function hasGuideAudience(guide: Guide, audience: GuideAudienceId) {
  if (guide.audiences) return guide.audiences.includes(audience);
  return audience === "anglers"
    ? guide.parentHub === "fish"
    : defaultIds[audience].has(guide.id);
}
