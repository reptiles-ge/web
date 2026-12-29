import { hasPhotoCoordinates } from "@/lib/photoCoordinates";

import type { GalleryImage, PhotoCredit } from "./speciesTypes";

export function hasPhotoCredit(credit?: PhotoCredit): credit is PhotoCredit {
  return Boolean(
    credit?.photographer ||
    credit?.location ||
    credit?.date ||
    hasPhotoCoordinates(credit),
  );
}

export function mergeGallery(
  base: GalleryImage[],
  translated?: GalleryImage[],
): GalleryImage[] {
  if (!translated?.length) return base;
  const bySrc = new Map(translated.map((item) => [item.src, item]));
  return base.map((item) => {
    const extra = bySrc.get(item.src);
    if (!extra) return item;
    const credit = overlayPhotoCredit(item.credit, extra.credit);
    const photoConfidence = extra.photoConfidence ?? item.photoConfidence;
    return {
      ...(credit ? { credit } : {}),
      ...(photoConfidence ? { photoConfidence } : {}),
      src: item.src,
    };
  });
}

export function overlayPhotoCredit(
  base?: PhotoCredit,
  extra?: PhotoCredit,
): PhotoCredit | undefined {
  const photographer = extra?.photographer ?? base?.photographer;
  const authorId = extra?.photographer ? extra.authorId : base?.authorId;
  const url = extra?.url ?? base?.url;
  const location = extra?.location ?? base?.location;
  const date = extra?.date ?? base?.date;
  const lat = base?.lat ?? extra?.lat;
  const lng = base?.lng ?? extra?.lng;
  const photoConfidence = extra?.photoConfidence ?? base?.photoConfidence;
  const merged: PhotoCredit = {
    ...(authorId ? { authorId } : {}),
    ...(photographer ? { photographer } : {}),
    ...(url ? { url } : {}),
    ...(location ? { location } : {}),
    ...(date ? { date } : {}),
    ...(typeof lat === "number" && typeof lng === "number" ? { lat, lng } : {}),
    ...(photoConfidence ? { photoConfidence } : {}),
  };
  return hasPhotoCredit(merged) ? merged : undefined;
}

export function resolvePhotoCredit(
  ...credits: Array<PhotoCredit | undefined>
): PhotoCredit | undefined {
  return credits.find(hasPhotoCredit);
}

export const images = {
  antsInHouseBait:
    "https://cdn.reptiles.ge/external/ant-bait-station-along-skirting-board.jpg",
  antsInHouseCleaning:
    "https://cdn.reptiles.ge/external/ants-countertop-cleaning-soapy-water.jpg",
  antsInHouseGap:
    "https://cdn.reptiles.ge/external/ants-entering-through-pipe-gap-kitchen.jpg",
  antsInHouseHero:
    "https://cdn.reptiles.ge/external/ants-kitchen-trail-crumbs-spilled-juice.jpg",
  antsInHouseSealing:
    "https://cdn.reptiles.ge/external/ants-home-sealing-skirting-board-crack.jpg",
  batInHouseHero: "/images/guides/bat-house-hero.jpg",
  batInHouseRoost: "/images/guides/bat-roost-natural.jpg",
  batInHouseWall: "/images/guides/bat-on-wall.jpg",
  bedBugsAtHomeHero:
    "https://cdn.reptiles.ge/images/guides/bed-bugs-at-home-hero.jpg",
  bedBugsAtHomeSigns:
    "https://cdn.reptiles.ge/images/guides/bed-bugs-at-home-signs.jpg",
  carpFishingHandling:
    "https://cdn.reptiles.ge/images/guides/carp-fishing-handling.jpg",
  carpFishingHero:
    "https://cdn.reptiles.ge/images/guides/carp-fishing-hero.jpg",
  carpFishingMeasurement:
    "https://cdn.reptiles.ge/images/guides/carp-fishing-measurement.jpg",
  clothesMothAdult: "/images/guides/clothes-moth-adult.jpg",
  clothesMothCloset:
    "https://cdn.reptiles.ge/images/guides/clothes-moth-closet.jpg",
  clothesMothLarva: "/images/guides/clothes-moth-larva.jpg",
  cockroachesInHouseHero: "/images/guides/cockroaches-at-home-hero.jpg",
  cockroachesInHouseInspection:
    "/images/guides/cockroaches-at-home-inspection.jpg",
  cockroachesInHouseTrap: "/images/guides/cockroaches-at-home-trap.jpg",
  cta: "https://cdn.reptiles.ge/landing-cta-cover.jpeg",
  detail: "https://cdn.reptiles.ge/vipera-dinnik-3.webp",
  fishingCalendarGarfish:
    "https://cdn.reptiles.ge/images/guides/fishing-calendar-garfish.jpg",
  fishingCalendarHero:
    "https://cdn.reptiles.ge/images/guides/fishing-calendar-hero.jpg",
  fishingCalendarMullet:
    "https://cdn.reptiles.ge/images/guides/fishing-calendar-mullet.jpg",
  fishingRulesHero:
    "https://cdn.reptiles.ge/images/guides/fishing-rules-hero.jpg",
  fishingRulesMeasure:
    "https://cdn.reptiles.ge/images/guides/fishing-rules-measure.jpg",
  fishingRulesRelease:
    "https://cdn.reptiles.ge/images/guides/fishing-rules-release.jpg",
  fleaAdultMacro: "/images/guides/flea-adult-macro-fedaro.jpg",
  fleasInHouseHero: "/images/guides/fleas-home-pet-care-hero.jpg",
  guidesHubAll: "https://cdn.reptiles.ge/images/guides/guides-hub-all.jpg",
  guidesHubAnglers:
    "https://cdn.reptiles.ge/images/guides/guides-hub-anglers.jpg",
  guidesHubHikers:
    "https://cdn.reptiles.ge/images/guides/guides-hub-hikers.jpg",
  guidesHubHunters:
    "https://cdn.reptiles.ge/images/guides/guides-hub-hunters.jpg",
  gyurzaBiteClinicalAssessment:
    "/images/guides/gyurza-bite-clinical-assessment.jpg",
  gyurzaBiteFieldPhoto:
    "https://cdn.reptiles.ge/macrovipera-lebetina-laura-1.jpg",
  gyurzaBiteHero: "/images/guides/gyurza-bite-hero.jpg",
  gyurzaBiteViperPortrait: "/images/guides/gyurza-bite-viper-portrait.jpg",
  hedgehogInWinterCurled:
    "https://cdn.reptiles.ge/images/guides/hedgehog-winter-curled-v2.jpg",
  hedgehogInWinterHero:
    "https://cdn.reptiles.ge/images/guides/hedgehog-winter-hero-v2.jpg",
  hedgehogInWinterNight:
    "https://cdn.reptiles.ge/images/guides/hedgehog-winter-night-v2.jpg",
  hedgehogInWinterTbilisi:
    "https://cdn.reptiles.ge/images/guides/hedgehog-winter-tbilisi-v2.jpg",
  hero: "https://cdn.reptiles.ge/hero-img.webp",
  homeSpotlight: "/images/home/vipera-dinniki-landing.jpg",
  ladybirdsInHouseBlackForm:
    "https://cdn.reptiles.ge/images/guides/ladybird-house-black-form.jpg",
  ladybirdsInHouseHero:
    "https://cdn.reptiles.ge/images/guides/ladybird-house-hero.jpg",
  ladybirdsInHouseMarking:
    "https://cdn.reptiles.ge/images/guides/ladybird-house-marking.jpg",
  ladybirdsInHouseSevenSpot:
    "https://cdn.reptiles.ge/images/guides/ladybird-house-seven-spot.jpg",
  mosquitoesAtHomeCover: "/images/guides/mosquitoes-at-home-cover.jpg",
  mosquitoesAtHomeHero: "/images/guides/mosquitoes-at-home-hero.jpg",
  mosquitoesAtHomeScreen: "/images/guides/mosquitoes-at-home-screen.jpg",
  mosquitoesAtHomeYard: "/images/guides/mosquitoes-at-home-yard.jpg",
  mouseInHouseCleanup:
    "https://cdn.reptiles.ge/external/mouse-dropping-disinfectant-cleanup.jpg",
  mouseInHouseHero:
    "https://cdn.reptiles.ge/external/house-mouse-kitchen-skirting-board-gap.jpg",
  mouseInHouseSealing:
    "https://cdn.reptiles.ge/external/mouse-entry-gap-steel-wool-sealant.jpg",
  mouseInHouseSigns:
    "https://cdn.reptiles.ge/external/mouse-signs-pantry-chewed-package.jpg",
  mouseInHouseTrap:
    "https://cdn.reptiles.ge/external/mouse-snap-trap-against-skirting-board.jpg",
  scorpionInHouseGap:
    "https://cdn.reptiles.ge/images/guides/scorpion-in-house-gap.jpg",
  scorpionInHouseHero:
    "https://cdn.reptiles.ge/images/guides/scorpion-in-house-hero.jpg",
  scorpionInHouseJar:
    "https://cdn.reptiles.ge/images/guides/scorpion-in-house-jar.jpg",
  scorpionStingCoolCompress:
    "https://cdn.reptiles.ge/images/guides/scorpion-sting-cool-compress.jpg",
  scorpionStingHero:
    "https://cdn.reptiles.ge/images/guides/scorpion-sting-hero.jpg",
  snakeBiteCall112:
    "https://cdn.reptiles.ge/images/guides/snake-bite-call-112.jpg",
  snakeBiteClinicalAssessment:
    "https://cdn.reptiles.ge/images/guides/snake-bite-clinical-assessment.jpg",
  snakeBiteHero: "https://cdn.reptiles.ge/images/guides/snake-bite-hero.jpg",
  snakeBiteKeepDistance:
    "https://cdn.reptiles.ge/images/guides/snake-bite-keep-distance.jpg",
  snakeBiteRemoveRing:
    "https://cdn.reptiles.ge/images/guides/snake-bite-remove-ring.jpg",
  snakesInYardHero: "https://cdn.reptiles.ge/telescopus-fallax-armen-1.jpg",
  snakesInYardHohenackeri:
    "https://cdn.reptiles.ge/zamenis-hohenackeri-lennart-1.jpg",
  snakesInYardNatrix: "https://cdn.reptiles.ge/natrix-natrix-louis-1.jpg",
  snakesInYardShelterFood: "/images/guides/snakes-in-yard-shelter-food.jpg",
  spiderInHouseFalseWidow:
    "https://cdn.reptiles.ge/steatoda-paykulliana-christian-1.jpg",
  spiderInHouseHero:
    "https://cdn.reptiles.ge/pholcus-phalangioides-zauri-2.jpg",
  spiderInHouseKarakurt:
    "https://cdn.reptiles.ge/latrodectus-tredecimguttatus-zakro-1.jpg",
  spiderInHouseTarantula:
    "https://cdn.reptiles.ge/lycosa-singoriensis-ka-1.jpg",
  stinkBugInHouseGap:
    "https://cdn.reptiles.ge/images/guides/stink-bug-window-gap.jpg",
  stinkBugInHouseHero:
    "https://cdn.reptiles.ge/images/guides/stink-bug-house-hero.jpg",
  stinkBugInHouseSealing:
    "https://cdn.reptiles.ge/images/guides/stink-bug-sealing-frame.jpg",
  stinkBugInHouseSoapyWater:
    "https://cdn.reptiles.ge/images/guides/stink-bug-soapy-water.jpg",
  tickBiteAfter: "https://cdn.reptiles.ge/images/guides/tick-bite-after.jpg",
  tickBiteGrass: "https://cdn.reptiles.ge/images/guides/tick-bite-grass.jpg",
  tickBiteHero: "https://cdn.reptiles.ge/images/guides/tick-bite-hero.jpg",
  tickBiteRemoval:
    "https://cdn.reptiles.ge/images/guides/tick-bite-removal.jpg",
  venomousFishHandling:
    "https://cdn.reptiles.ge/images/guides/venomous-fish-handling.jpg",
  venomousFishHero:
    "https://cdn.reptiles.ge/images/guides/venomous-fish-hero.jpg",
  venomousFishHotWater:
    "https://cdn.reptiles.ge/images/guides/venomous-fish-hot-water.jpg",
  waspNestComb: "/images/guides/wasp-nest-open-comb.jpg",
  waspNestHero: "/images/guides/wasp-nest-enclosed.jpg",
};
