export const GUIDE_ARTICLE_PATHS = [
  "/fish/shxamiani-tevzebi",
  "/insects/baghlinjo-sakhlshi",
  "/insects/chiamaiebi-sakhlshi",
  "/insects/chianchvelebi-sakhlshi",
  "/insects/chrchili-tansatsmelshi",
  "/insects/farosana-sakhlshi",
  "/insects/krazanis-bude",
  "/insects/koghoebi-sakhlshi-da-ezoshi",
  "/insects/rtsqilebi-sakhlshi",
  "/insects/taraknebi-sakhlshi",
  "/insects/tkipis-nakbeni",
  "/mammals/ghamura-sakhlshi",
  "/mammals/tagvi-sakhlshi",
  "/mammals/zgharbi-zamtarshi",
  "/scorpions/morielis-nakbeni",
  "/scorpions/morieli-sakhlshi",
  "/snakes/giurzas-nakbeni",
  "/snakes/gveli-ezoshi",
  "/snakes/gvelis-nakbeni",
  "/spiders/oboba-sakhlshi",
] as const;

export type GuideArticlePath = (typeof GUIDE_ARTICLE_PATHS)[number];
