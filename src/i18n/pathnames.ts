function kaLatin<K extends `/${string}`, L extends `/${string}`>(
  ka: K,
  latin: L,
) {
  return { en: latin, ka, ru: latin, tr: latin } as const;
}

export const pathnames = {
  "/": "/",
  "/about": "/about",
  "/amphibians": kaLatin("/amfibiebi", "/amphibians"),
  "/amphibians/[slug]": kaLatin("/amfibiebi/[slug]", "/amphibians/[slug]"),
  "/amphibians/bayayi": kaLatin("/amfibiebi/bayayi", "/amphibians/frogs"),
  "/amphibians/bayayi/saxeoebebi": kaLatin(
    "/amfibiebi/bayayi/saxeoebebi",
    "/amphibians/frogs/species",
  ),
  "/amphibians/saxeoebebi": kaLatin(
    "/amfibiebi/saxeoebebi",
    "/amphibians/species",
  ),
  "/amphibians/tritoni-salamandra": kaLatin(
    "/amfibiebi/tritoni-salamandra",
    "/amphibians/newts",
  ),
  "/authors": kaLatin("/kontributorebi", "/contributors"),
  "/authors/[slug]": kaLatin("/kontributorebi/[slug]", "/contributors/[slug]"),
  "/birds": kaLatin("/prinvelebi", "/birds"),
  "/birds/[slug]": kaLatin("/prinvelebi/[slug]", "/birds/[slug]"),
  "/birds/saxeoebebi": kaLatin("/prinvelebi/saxeoebebi", "/birds/species"),
  "/contact": "/contact",
  "/dangerous-animals": kaLatin("/sashishi-tskhovelebi", "/dangerous-animals"),
  "/developers": "/developers",
  "/fish": kaLatin("/tevzebi", "/fish"),
  "/fish/[slug]": kaLatin("/tevzebi/[slug]", "/fish/[slug]"),
  "/fish/kobris-tevzaoba": kaLatin(
    "/tevzebi/kobris-tevzaoba",
    "/fish/carp-fishing",
  ),
  "/fish/saxeoebebi": kaLatin("/tevzebi/saxeoebebi", "/fish/species"),
  "/fish/shxamiani-tevzebi": kaLatin(
    "/tevzebi/shxamiani-tevzebi",
    "/fish/venomous-fish",
  ),
  "/fish/tevzaobis-kalendari": kaLatin(
    "/tevzebi/tevzaobis-kalendari",
    "/fish/fishing-calendar",
  ),
  "/fish/tevzaobis-tsesebi": kaLatin(
    "/tevzebi/tevzaobis-tsesebi",
    "/fish/fishing-rules",
  ),
  "/guides/[slug]": {
    en: "/guides/[slug]",
    ka: "/gidebi/[slug]",
    ru: "/guides/[slug]",
    tr: "/rehberler/[slug]",
  },
  "/insects": kaLatin("/mtserebi", "/insects"),
  "/insects/[slug]": kaLatin("/mtserebi/[slug]", "/insects/[slug]"),
  "/insects/baghlinjo-sakhlshi": kaLatin(
    "/mtserebi/baghlinjo-sakhlshi",
    "/insects/bed-bugs-at-home",
  ),
  "/insects/chiamaiebi-sakhlshi": kaLatin(
    "/mtserebi/chiamaiebi-sakhlshi",
    "/insects/ladybirds-in-house",
  ),
  "/insects/chianchvelebi-sakhlshi": kaLatin(
    "/mtserebi/chianchvelebi-sakhlshi",
    "/insects/ants-in-house",
  ),
  "/insects/chrchili-tansatsmelshi": kaLatin(
    "/mtserebi/chrchili-tansatsmelshi",
    "/insects/clothes-moths",
  ),
  "/insects/farosana-sakhlshi": kaLatin(
    "/mtserebi/farosana-sakhlshi",
    "/insects/stink-bug-in-house",
  ),
  "/insects/koghoebi-sakhlshi-da-ezoshi": kaLatin(
    "/mtserebi/koghoebi-sakhlshi-da-ezoshi",
    "/insects/mosquitoes-at-home",
  ),
  "/insects/krazanis-bude": kaLatin(
    "/mtserebi/krazanis-bude",
    "/insects/wasp-nest",
  ),
  "/insects/rtsqilebi-sakhlshi": kaLatin(
    "/mtserebi/rtsqilebi-sakhlshi",
    "/insects/fleas-in-house",
  ),
  "/insects/saxeoebebi": kaLatin("/mtserebi/saxeoebebi", "/insects/species"),
  "/insects/taraknebi-sakhlshi": kaLatin(
    "/mtserebi/taraknebi-sakhlshi",
    "/insects/cockroaches-at-home",
  ),
  "/insects/tkipis-nakbeni": kaLatin(
    "/mtserebi/tkipis-nakbeni",
    "/insects/tick-bite",
  ),
  "/lizards": kaLatin("/xvlikebi", "/lizards"),
  "/lizards/[slug]": kaLatin("/xvlikebi/[slug]", "/lizards/[slug]"),
  "/lizards/darevskia": kaLatin("/xvlikebi/darevskia", "/lizards/darevskia"),
  "/lizards/identifikacia": kaLatin(
    "/xvlikebi/identifikacia",
    "/lizards/identify",
  ),
  "/lizards/saxeoebebi": kaLatin("/xvlikebi/saxeoebebi", "/lizards/species"),
  "/lizards/xvliki-sakhlshi": kaLatin(
    "/xvlikebi/xvliki-sakhlshi",
    "/lizards/in-the-house",
  ),
  "/lizards/xvlikis-da-gvelxokeras-gansxvaveba": kaLatin(
    "/xvlikebi/xvlikis-da-gvelxokeras-gansxvaveba",
    "/lizards/lizard-or-glass-lizard",
  ),
  "/mammals": kaLatin("/dzuzumtsovrebi", "/mammals"),
  "/mammals/[slug]": kaLatin("/dzuzumtsovrebi/[slug]", "/mammals/[slug]"),
  "/mammals/datvi-shekhvedra": kaLatin(
    "/dzuzumtsovrebi/datvi-shekhvedra",
    "/mammals/bear-encounter",
  ),
  "/mammals/ghamura-sakhlshi": kaLatin(
    "/dzuzumtsovrebi/ghamura-sakhlshi",
    "/mammals/bat-in-the-house",
  ),
  "/mammals/saxeoebebi": kaLatin(
    "/dzuzumtsovrebi/saxeoebebi",
    "/mammals/species",
  ),
  "/mammals/tagvi-sakhlshi": kaLatin(
    "/dzuzumtsovrebi/tagvi-sakhlshi",
    "/mammals/mouse-in-house",
  ),
  "/mammals/tura-ezoshi": kaLatin(
    "/dzuzumtsovrebi/tura-ezoshi",
    "/mammals/jackal-in-the-yard",
  ),
  "/mammals/zgharbi-zamtarshi": kaLatin(
    "/dzuzumtsovrebi/zgharbi-zamtarshi",
    "/mammals/hedgehog-in-winter",
  ),
  "/news": "/news",
  "/news/[slug]": "/news/[slug]",
  "/news/page/[page]": "/news/page/[page]",
  "/photo-use": kaLatin("/fotoebis-gamoyeneba", "/photo-use"),
  "/privacy": "/privacy",
  "/quiz": "/quiz",
  "/quiz/[slug]": "/quiz/[slug]",
  "/regions": "/regions",
  "/regions/[id]": "/regions/[id]",
  "/risk-to-humans": kaLatin("/riskis-doneebi", "/risk-to-humans"),
  "/saved": "/saved",
  "/scorpions": kaLatin("/morieli", "/scorpions"),
  "/scorpions/[slug]": kaLatin("/morieli/[slug]", "/scorpions/[slug]"),
  "/scorpions/morieli-sakhlshi": kaLatin(
    "/morieli/morieli-sakhlshi",
    "/scorpions/scorpion-in-house",
  ),
  "/scorpions/morielis-nakbeni": kaLatin(
    "/morieli/morielis-nakbeni",
    "/scorpions/scorpion-sting",
  ),
  "/snakes": kaLatin("/gvelebi", "/snakes"),
  "/snakes/[slug]": kaLatin("/gvelebi/[slug]", "/snakes/[slug]"),
  "/snakes/didi-gvelebi": kaLatin("/gvelebi/didi-gvelebi", "/snakes/largest"),
  "/snakes/gavrtseleba": kaLatin("/gvelebi/gavrtseleba", "/snakes/range"),
  "/snakes/giurzas-nakbeni": kaLatin(
    "/gvelebi/giurzas-nakbeni",
    "/snakes/blunt-nosed-viper-bite",
  ),
  "/snakes/gveli-ezoshi": kaLatin(
    "/gvelebi/gveli-ezoshi",
    "/snakes-in-the-yard",
  ),
  "/snakes/gvelis-nakbeni": kaLatin("/gvelebi/gvelis-nakbeni", "/snakes/bite"),
  "/snakes/shxamiani-gvelis-amocnoba": kaLatin(
    "/gvelebi/shxamiani-gvelis-amocnoba",
    "/snakes/identify-venomous",
  ),
  "/species": "/species",
  "/spiders": kaLatin("/obobebi", "/spiders"),
  "/spiders/[slug]": kaLatin("/obobebi/[slug]", "/spiders/[slug]"),
  "/spiders/oboba-sakhlshi": kaLatin(
    "/obobebi/oboba-sakhlshi",
    "/spiders/spider-in-house",
  ),
  "/spiders/obobis-nakbeni": kaLatin(
    "/obobebi/obobis-nakbeni",
    "/spiders/bite",
  ),
  "/spiders/saxeoebebi": kaLatin("/obobebi/saxeoebebi", "/spiders/species"),
  "/spiders/shxamiani-obobebi": kaLatin(
    "/obobebi/shxamiani-obobebi",
    "/spiders/venomous",
  ),
  "/terms-and-conditions": "/terms-and-conditions",
  "/turtles": kaLatin("/kuebi", "/turtles"),
  "/turtles/[slug]": kaLatin("/kuebi/[slug]", "/turtles/[slug]"),
  "/turtles/identifikacia": kaLatin(
    "/kuebi/identifikacia",
    "/turtles/identify",
  ),
  "/turtles/saxeoebebi": kaLatin("/kuebi/saxeoebebi", "/turtles/species"),
  "/turtles/tsqlis-kuebi": kaLatin(
    "/kuebi/tsqlis-kuebi",
    "/turtles/freshwater",
  ),
  "/turtles/xmelis-kuebi": kaLatin("/kuebi/xmelis-kuebi", "/turtles/land"),
  "/venomous-snakes": kaLatin("/gvelebi/shxamiani-gvelebi", "/venomous-snakes"),
} as const;
