import type { GuideArticlePath } from "./guideArticlePaths";

export const GUIDE_ARTICLE_ROUTES = {
  "/fish/kobris-tevzaoba": {
    legacyKa: "/tevzebi/kobris-tevzaoba",
    legacyLatin: "/fish/carp-fishing",
    route: "/guides/kobris-tevzaoba",
  },
  "/fish/shxamiani-tevzebi": {
    legacyKa: "/tevzebi/shxamiani-tevzebi",
    legacyLatin: "/fish/venomous-fish",
    route: "/guides/shxamiani-tevzebi",
  },
  "/fish/tevzaobis-kalendari": {
    legacyKa: "/tevzebi/tevzaobis-kalendari",
    legacyLatin: "/fish/fishing-calendar",
    route: "/guides/tevzaobis-kalendari",
  },
  "/fish/tevzaobis-tsesebi": {
    legacyKa: "/tevzebi/tevzaobis-tsesebi",
    legacyLatin: "/fish/fishing-rules",
    route: "/guides/tevzaobis-tsesebi",
  },
  "/insects/baghlinjo-sakhlshi": {
    legacyKa: "/mtserebi/baghlinjo-sakhlshi",
    legacyLatin: "/insects/bed-bugs-at-home",
    route: "/guides/baghlinjo-sakhlshi",
  },
  "/insects/chiamaiebi-sakhlshi": {
    legacyKa: "/mtserebi/chiamaiebi-sakhlshi",
    legacyLatin: "/insects/ladybirds-in-house",
    route: "/guides/chiamaiebi-sakhlshi",
  },
  "/insects/chianchvelebi-sakhlshi": {
    legacyKa: "/mtserebi/chianchvelebi-sakhlshi",
    legacyLatin: "/insects/ants-in-house",
    route: "/guides/chianchvelebi-sakhlshi",
  },
  "/insects/chrchili-tansatsmelshi": {
    legacyKa: "/mtserebi/chrchili-tansatsmelshi",
    legacyLatin: "/insects/clothes-moths",
    route: "/guides/chrchili-tansatsmelshi",
  },
  "/insects/farosana-sakhlshi": {
    legacyKa: "/mtserebi/farosana-sakhlshi",
    legacyLatin: "/insects/stink-bug-in-house",
    route: "/guides/farosana-sakhlshi",
  },
  "/insects/koghoebi-sakhlshi-da-ezoshi": {
    legacyKa: "/mtserebi/koghoebi-sakhlshi-da-ezoshi",
    legacyLatin: "/insects/mosquitoes-at-home",
    route: "/guides/koghoebi-sakhlshi-da-ezoshi",
  },
  "/insects/krazanis-bude": {
    legacyKa: "/mtserebi/krazanis-bude",
    legacyLatin: "/insects/wasp-nest",
    route: "/guides/krazanis-bude",
  },
  "/insects/rtsqilebi-sakhlshi": {
    legacyKa: "/mtserebi/rtsqilebi-sakhlshi",
    legacyLatin: "/insects/fleas-in-house",
    route: "/guides/rtsqilebi-sakhlshi",
  },
  "/insects/taraknebi-sakhlshi": {
    legacyKa: "/mtserebi/taraknebi-sakhlshi",
    legacyLatin: "/insects/cockroaches-at-home",
    route: "/guides/taraknebi-sakhlshi",
  },
  "/insects/tkipis-nakbeni": {
    legacyKa: "/mtserebi/tkipis-nakbeni",
    legacyLatin: "/insects/tick-bite",
    route: "/guides/tkipis-nakbeni",
  },
  "/mammals/ghamura-sakhlshi": {
    legacyKa: "/dzuzumtsovrebi/ghamura-sakhlshi",
    legacyLatin: "/mammals/bat-in-the-house",
    route: "/guides/ghamura-sakhlshi",
  },
  "/mammals/tagvi-sakhlshi": {
    legacyKa: "/dzuzumtsovrebi/tagvi-sakhlshi",
    legacyLatin: "/mammals/mouse-in-house",
    route: "/guides/tagvi-sakhlshi",
  },
  "/mammals/zgharbi-zamtarshi": {
    legacyKa: "/dzuzumtsovrebi/zgharbi-zamtarshi",
    legacyLatin: "/mammals/hedgehog-in-winter",
    route: "/guides/zgharbi-zamtarshi",
  },
  "/scorpions/morieli-sakhlshi": {
    legacyKa: "/morieli/morieli-sakhlshi",
    legacyLatin: "/scorpions/scorpion-in-house",
    route: "/guides/morieli-sakhlshi",
  },
  "/scorpions/morielis-nakbeni": {
    legacyKa: "/morieli/morielis-nakbeni",
    legacyLatin: "/scorpions/scorpion-sting",
    route: "/guides/morielis-nakbeni",
  },
  "/snakes/giurzas-nakbeni": {
    legacyKa: "/gvelebi/giurzas-nakbeni",
    legacyLatin: "/snakes/blunt-nosed-viper-bite",
    route: "/guides/giurzas-nakbeni",
  },
  "/snakes/gveli-ezoshi": {
    legacyKa: "/gvelebi/gveli-ezoshi",
    legacyLatin: "/snakes-in-the-yard",
    route: "/guides/gveli-ezoshi",
  },
  "/snakes/gvelis-nakbeni": {
    legacyKa: "/gvelebi/gvelis-nakbeni",
    legacyLatin: "/snakes/bite",
    route: "/guides/gvelis-nakbeni",
  },
  "/spiders/oboba-sakhlshi": {
    legacyKa: "/obobebi/oboba-sakhlshi",
    legacyLatin: "/spiders/spider-in-house",
    route: "/guides/oboba-sakhlshi",
  },
} as const satisfies Record<
  GuideArticlePath,
  { legacyKa: string; legacyLatin: string; route: `/guides/${string}` }
>;

export type GuideArticleRoute =
  (typeof GUIDE_ARTICLE_ROUTES)[GuideArticlePath]["route"];

export const GUIDE_ARTICLE_ROUTE_PATHS: readonly GuideArticleRoute[] =
  Object.values(GUIDE_ARTICLE_ROUTES).map((entry) => entry.route);

export function guideArticleRoute(path: GuideArticlePath): GuideArticleRoute {
  return GUIDE_ARTICLE_ROUTES[path].route;
}

const LEGACY_GUIDE_ROUTES: ReadonlyMap<string, GuideArticleRoute> = new Map(
  Object.entries(GUIDE_ARTICLE_ROUTES).flatMap(([legacy, entry]) =>
    [legacy, entry.legacyKa, entry.legacyLatin].map(
      (path) => [path, entry.route] as const,
    ),
  ),
);

export function legacyGuideRoute(path: string): GuideArticleRoute | undefined {
  return LEGACY_GUIDE_ROUTES.get(path);
}
