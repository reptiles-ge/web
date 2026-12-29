import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";

import type { GroupHubId } from "@/lib/groupHubs";

import { guideArticleRedirects } from "@/i18n/guideArticleRedirects";
import { isPrefixedLocale, type PrefixedLocale } from "@/i18n/localeMeta";
import { type AppLocale, routing } from "@/i18n/routing";
import { legacyPhotographerRedirectPath } from "@/lib/photographerRedirects";
import { hasRoutePlaceholder } from "@/lib/routePlaceholder";
import {
  getSpeciesHubId,
  getSpeciesPublicSlug,
  resolveSpeciesId,
  resolveSpeciesIdInHub,
} from "@/lib/speciesSlugTable";

const intlMiddleware = createMiddleware(routing);

const KA_HUB: Record<GroupHubId, string> = {
  amphibians: "amfibiebi",
  birds: "prinvelebi",
  fish: "tevzebi",
  insects: "mtserebi",
  lizards: "xvlikebi",
  mammals: "dzuzumtsovrebi",
  scorpions: "morieli",
  snakes: "gvelebi",
  spiders: "obobebi",
  turtles: "kuebi",
};

const KA_PREFIX_TO_HUB: Record<string, GroupHubId> = {
  amfibiebi: "amphibians",
  dzuzumtsovrebi: "mammals",
  gvelebi: "snakes",
  kuebi: "turtles",
  moriebi: "scorpions",
  morieli: "scorpions",
  mtserebi: "insects",
  obobebi: "spiders",
  prinvelebi: "birds",
  tevzebi: "fish",
  xvlikebi: "lizards",
};

const HUB_SEGMENT =
  "snakes|lizards|turtles|amphibians|birds|mammals|scorpions|spiders|insects|fish";
const KA_HUB_SEGMENT =
  "gvelebi|xvlikebi|kuebi|amfibiebi|prinvelebi|dzuzumtsovrebi|morieli|moriebi|obobebi|mtserebi|tevzebi";
const PREFIX_SEGMENT = "en|ru|tr";

const GUIDE_REDIRECTS = guideArticleRedirects();

const PERMANENT_REDIRECTS: Record<string, string> = {
  ...GUIDE_REDIRECTS.ka,
  "/amphibians": "/amfibiebi",
  "/amphibians/bayayi": "/amfibiebi/bayayi",
  "/amphibians/bayayi/saxeoebebi": "/amfibiebi/bayayi/saxeoebebi",
  "/amphibians/frogs": "/amfibiebi/bayayi",
  "/amphibians/frogs/species": "/amfibiebi/bayayi/saxeoebebi",
  "/amphibians/newts": "/amfibiebi/tritoni-salamandra",
  "/amphibians/saxeoebebi": "/amfibiebi/saxeoebebi",
  "/amphibians/species": "/amfibiebi/saxeoebebi",
  "/amphibians/tritoni-salamandra": "/amfibiebi/tritoni-salamandra",
  "/authors": "/kontributorebi",
  "/contributors": "/kontributorebi",
  "/dangerous-animals": "/sashishi-tskhovelebi",
  "/dzuzumtsovrebi/ghamura-saxlshi": "/dzuzumtsovrebi/ghamura-sakhlshi",
  "/fish/saxeoebebi": "/tevzebi/saxeoebebi",
  "/fish/species": "/tevzebi/saxeoebebi",
  "/fotografebi": "/kontributorebi",
  "/gvelebi/sakartvelos-gvelebi": "/gvelebi",
  "/gvelebi/saxeoebebi": "/gvelebi",
  "/gvelebi/tsqlis-ankara": "/gvelebi/tsklis-ankara",
  "/gvelebi/vipera-ammodytes": "/gvelebi/tsxvirrkosani-gvelgesla",
  "/identify": "/species",
  "/lizards": "/xvlikebi",
  "/lizards/darevskia": "/xvlikebi/darevskia",
  "/lizards/identifikacia": "/xvlikebi/identifikacia",
  "/lizards/identify": "/xvlikebi/identifikacia",
  "/lizards/in-the-house": "/xvlikebi/xvliki-sakhlshi",
  "/lizards/lizard-or-glass-lizard":
    "/xvlikebi/xvlikis-da-gvelxokeras-gansxvaveba",
  "/lizards/saxeoebebi": "/xvlikebi/saxeoebebi",
  "/lizards/species": "/xvlikebi/saxeoebebi",
  "/lizards/xvliki-sakhlshi": "/xvlikebi/xvliki-sakhlshi",
  "/lizards/xvliki-saxlshi": "/xvlikebi/xvliki-sakhlshi",
  "/lizards/xvlikis-da-gvelxokeras-gansxvaveba":
    "/xvlikebi/xvlikis-da-gvelxokeras-gansxvaveba",
  "/mammals/bear-encounter": "/dzuzumtsovrebi/datvi-shekhvedra",
  "/mammals/datvi-shekhvedra": "/dzuzumtsovrebi/datvi-shekhvedra",
  "/mammals/ghamura-saxlshi": "/dzuzumtsovrebi/ghamura-sakhlshi",
  "/mammals/jackal-in-the-yard": "/dzuzumtsovrebi/tura-ezoshi",
  "/mammals/saxeoebebi": "/dzuzumtsovrebi/saxeoebebi",
  "/mammals/species": "/dzuzumtsovrebi/saxeoebebi",
  "/mammals/tura-ezoshi": "/dzuzumtsovrebi/tura-ezoshi",
  "/photo-use": "/fotoebis-gamoyeneba",
  "/photographers": "/kontributorebi",
  "/prinvelebi/mtsqeri": "/prinvelebi/mtskeri",
  "/quiz/gvelis-identifikacia": "/quiz/romeli-gvelia",
  "/quiz/which-lizard": "/quiz/romeli-xvlikia",
  "/quiz/which-snake": "/quiz/romeli-gvelia",
  "/regions/samegrelo": "/regions/samegrelo-zemo-svaneti",
  "/regions/zemo-svaneti": "/regions/samegrelo-zemo-svaneti",
  "/snakes": "/gvelebi",
  "/snakes-in-the-yard": "/gvelebi/gveli-ezoshi",
  "/snakes/bite": "/gvelebi/gvelis-nakbeni",
  "/snakes/didi-gvelebi": "/gvelebi/didi-gvelebi",
  "/snakes/gavrtseleba": "/gvelebi/gavrtseleba",
  "/snakes/gveli-ezoshi": "/gvelebi/gveli-ezoshi",
  "/snakes/gvelis-nakbeni": "/gvelebi/gvelis-nakbeni",
  "/snakes/identify-venomous": "/gvelebi/shxamiani-gvelis-amocnoba",
  "/snakes/largest": "/gvelebi/didi-gvelebi",
  "/snakes/range": "/gvelebi/gavrtseleba",
  "/snakes/sakartvelos-gvelebi": "/gvelebi",
  "/snakes/saxeoebebi": "/gvelebi",
  "/snakes/shxamiani-gvelis-amocnoba": "/gvelebi/shxamiani-gvelis-amocnoba",
  "/snakes/species": "/gvelebi",
  "/snakes/venomous": "/gvelebi/shxamiani-gvelebi",
  "/snakes/vipera-ammodytes": "/gvelebi/tsxvirrkosani-gvelgesla",
  "/species/vipera-ammodytes": "/gvelebi/tsxvirrkosani-gvelgesla",
  "/spiders/bite": "/obobebi/obobis-nakbeni",
  "/spiders/obobis-nakbeni": "/obobebi/obobis-nakbeni",
  "/spiders/saxeoebebi": "/obobebi/saxeoebebi",
  "/spiders/shxamiani-obobebi": "/obobebi/shxamiani-obobebi",
  "/spiders/species": "/obobebi/saxeoebebi",
  "/spiders/venomous": "/obobebi/shxamiani-obobebi",
  "/terms": "/terms-and-conditions",
  "/turtles": "/kuebi",
  "/turtles/freshwater": "/kuebi/tsqlis-kuebi",
  "/turtles/identifikacia": "/kuebi/identifikacia",
  "/turtles/identify": "/kuebi/identifikacia",
  "/turtles/land": "/kuebi/xmelis-kuebi",
  "/turtles/saxeoebebi": "/kuebi/saxeoebebi",
  "/turtles/species": "/kuebi/saxeoebebi",
  "/turtles/tsqlis-kuebi": "/kuebi/tsqlis-kuebi",
  "/turtles/xmelis-kuebi": "/kuebi/xmelis-kuebi",
  "/v1/docs": "/docs",
  "/venomous-snakes": "/gvelebi/shxamiani-gvelebi",
  "/xvlikebi/xvliki-saxlshi": "/xvlikebi/xvliki-sakhlshi",
};

const TEMPORARY_REDIRECTS: Record<string, string> = {
  "/gvelebi/dolichophis-caspius": "/gvelebi",
  "/gvelebi/qvitelmutsela-mtsuravi": "/gvelebi",
  "/snakes/dolichophis-caspius": "/gvelebi",
  "/species/dolichophis-caspius": "/gvelebi",
};

const PREFIXED_PERMANENT_REDIRECTS: Record<string, string> = {
  "/amfibiebi": "/amphibians",
  "/amfibiebi/bayayi": "/amphibians/frogs",
  "/amfibiebi/bayayi/saxeoebebi": "/amphibians/frogs/species",
  "/amfibiebi/saxeoebebi": "/amphibians/species",
  "/amfibiebi/tritoni-salamandra": "/amphibians/newts",
  "/amphibians/bayayi": "/amphibians/frogs",
  "/amphibians/bayayi/saxeoebebi": "/amphibians/frogs/species",
  "/amphibians/saxeoebebi": "/amphibians/species",
  "/amphibians/tritoni-salamandra": "/amphibians/newts",
  "/authors": "/contributors",
  "/avtorebi": "/contributors",
  "/birds/saxeoebebi": "/birds/species",
  "/dzuzumtsovrebi": "/mammals",
  "/dzuzumtsovrebi/datvi-shekhvedra": "/mammals/bear-encounter",
  "/dzuzumtsovrebi/ghamura-saxlshi": "/mammals/bat-in-the-house",
  "/dzuzumtsovrebi/saxeoebebi": "/mammals/species",
  "/dzuzumtsovrebi/tura-ezoshi": "/mammals/jackal-in-the-yard",
  "/fish/saxeoebebi": "/fish/species",
  "/fotoebis-gamoyeneba": "/photo-use",
  "/fotografebi": "/contributors",
  "/gvelebi": "/snakes",
  "/gvelebi/didi-gvelebi": "/snakes/largest",
  "/gvelebi/gavrtseleba": "/snakes/range",
  "/gvelebi/gveli-ezoshi": "/snakes-in-the-yard",
  "/gvelebi/gvelis-nakbeni": "/snakes/bite",
  "/gvelebi/sakartvelos-gvelebi": "/snakes",
  "/gvelebi/saxeoebebi": "/snakes",
  "/gvelebi/shxamiani-gvelebi": "/venomous-snakes",
  "/gvelebi/shxamiani-gvelis-amocnoba": "/snakes/identify-venomous",
  "/gvelebi/vipera-ammodytes": "/snakes/vipera-transcaucasiana",
  "/identify": "/species",
  "/insects/saxeoebebi": "/insects/species",
  "/kontributorebi": "/contributors",
  "/kuebi": "/turtles",
  "/kuebi/identifikacia": "/turtles/identify",
  "/kuebi/saxeoebebi": "/turtles/species",
  "/kuebi/tsqlis-kuebi": "/turtles/freshwater",
  "/kuebi/xmelis-kuebi": "/turtles/land",
  "/lizards/identifikacia": "/lizards/identify",
  "/lizards/saxeoebebi": "/lizards/species",
  "/lizards/xvliki-sakhlshi": "/lizards/in-the-house",
  "/lizards/xvliki-saxlshi": "/lizards/in-the-house",
  "/lizards/xvlikis-da-gvelxokeras-gansxvaveba":
    "/lizards/lizard-or-glass-lizard",
  "/mammals/datvi-shekhvedra": "/mammals/bear-encounter",
  "/mammals/ghamura-saxlshi": "/mammals/bat-in-the-house",
  "/mammals/saxeoebebi": "/mammals/species",
  "/mammals/tura-ezoshi": "/mammals/jackal-in-the-yard",
  "/mtserebi/saxeoebebi": "/insects/species",
  "/obobebi": "/spiders",
  "/obobebi/obobis-nakbeni": "/spiders/bite",
  "/obobebi/saxeoebebi": "/spiders/species",
  "/obobebi/shxamiani-obobebi": "/spiders/venomous",
  "/photographers": "/contributors",
  "/prinvelebi": "/birds",
  "/prinvelebi/saxeoebebi": "/birds/species",
  "/regions/samegrelo": "/regions/samegrelo-zemo-svaneti",
  "/regions/zemo-svaneti": "/regions/samegrelo-zemo-svaneti",
  "/sashishi-tskhovelebi": "/dangerous-animals",
  "/snakes/didi-gvelebi": "/snakes/largest",
  "/snakes/gavrtseleba": "/snakes/range",
  "/snakes/gvelis-nakbeni": "/snakes/bite",
  "/snakes/sakartvelos-gvelebi": "/snakes",
  "/snakes/saxeoebebi": "/snakes",
  "/snakes/shxamiani-gvelis-amocnoba": "/snakes/identify-venomous",
  "/snakes/species": "/snakes",
  "/snakes/vipera-ammodytes": "/snakes/vipera-transcaucasiana",
  "/species/vipera-ammodytes": "/snakes/vipera-transcaucasiana",
  "/spiders/obobis-nakbeni": "/spiders/bite",
  "/spiders/saxeoebebi": "/spiders/species",
  "/spiders/shxamiani-obobebi": "/spiders/venomous",
  "/terms": "/terms-and-conditions",
  "/tevzebi/saxeoebebi": "/fish/species",
  "/turtles/identifikacia": "/turtles/identify",
  "/turtles/saxeoebebi": "/turtles/species",
  "/turtles/tsqlis-kuebi": "/turtles/freshwater",
  "/turtles/xmelis-kuebi": "/turtles/land",
  "/xvlikebi": "/lizards",
  "/xvlikebi/darevskia": "/lizards/darevskia",
  "/xvlikebi/identifikacia": "/lizards/identify",
  "/xvlikebi/saxeoebebi": "/lizards/species",
  "/xvlikebi/xvliki-sakhlshi": "/lizards/in-the-house",
  "/xvlikebi/xvliki-saxlshi": "/lizards/in-the-house",
  "/xvlikebi/xvlikis-da-gvelxokeras-gansxvaveba":
    "/lizards/lizard-or-glass-lizard",
};

const PREFIXED_TEMPORARY_REDIRECTS: Record<string, string> = {
  "/gvelebi/qvitelmutsela-mtsuravi": "/snakes",
  "/snakes/dolichophis-caspius": "/snakes",
  "/species/dolichophis-caspius": "/snakes",
};

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (request.nextUrl.hostname === "www.reptiles.ge") {
    const url = new URL(request.url);
    url.hostname = "reptiles.ge";
    url.pathname = pathname;
    return NextResponse.redirect(url, 301);
  }

  if (hasRoutePlaceholder(pathname)) {
    return new NextResponse("Not found", {
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
      },
      status: 404,
    });
  }

  if (pathname === "/ka" || pathname.startsWith("/ka/")) {
    const [target, status] = resolveRedirects(
      request,
      pathname.slice(3) || "/",
    );
    return redirectTo(request, target, status);
  }

  const redirect = redirectPath(pathname);
  if (redirect) return redirectTo(request, redirect[0], redirect[1]);

  if (pathname !== request.nextUrl.pathname) {
    const [target, status] = resolveRedirects(request, pathname);
    return redirectTo(request, target, target === pathname ? 308 : status);
  }

  const response = intlMiddleware(request);
  const intlRedirect = response.headers.get("location");
  if (intlRedirect && response.status >= 300 && response.status < 400) {
    return NextResponse.redirect(intlRedirect, 301);
  }
  if (
    !request.headers.has("x-next-intl-locale") &&
    ![...request.headers.keys()].some((name) =>
      name.startsWith("x-middleware-"),
    )
  ) {
    response.headers.delete("x-middleware-override-headers");
    for (const name of [...response.headers.keys()]) {
      if (name.startsWith("x-middleware-request-")) {
        response.headers.delete(name);
      }
    }
  }
  return response;
}

function configuredRedirectPath(pathname: string): [string, 301 | 302] | null {
  const temporary = TEMPORARY_REDIRECTS[pathname];
  if (temporary) return [temporary, 302];

  const permanent = PERMANENT_REDIRECTS[pathname];
  if (permanent) return [GUIDE_REDIRECTS.ka[permanent] ?? permanent, 301];

  const contributor = pathname.match(
    /^\/(?:avtorebi|authors|contributors|fotografebi|photographers)\/([^/]+)$/,
  );
  if (contributor) return [`/kontributorebi/${contributor[1]}`, 301];

  const [, prefix, prefixedPath] =
    pathname.match(new RegExp(`^\\/(${PREFIX_SEGMENT})(\\/.*)$`)) ?? [];
  if (prefix && prefixedPath && isPrefixedLocale(prefix)) {
    const quiz = prefixedQuizRedirectPath(prefix, prefixedPath);
    if (quiz && quiz !== pathname) return [quiz, 301];

    const temporary = PREFIXED_TEMPORARY_REDIRECTS[prefixedPath];
    if (temporary) return [`/${prefix}${temporary}`, 302];

    const guide = GUIDE_REDIRECTS.prefixed[prefix][prefixedPath];
    if (guide) return [`/${prefix}${guide}`, 301];

    const permanent = PREFIXED_PERMANENT_REDIRECTS[prefixedPath];
    if (permanent) {
      const target = GUIDE_REDIRECTS.prefixed[prefix][permanent] ?? permanent;
      return [`/${prefix}${target}`, 301];
    }

    const contributor = prefixedPath.match(
      /^\/(?:avtorebi|authors|fotografebi|kontributorebi|photographers)\/([^/]+)$/,
    );
    if (contributor) return [`/${prefix}/contributors/${contributor[1]}`, 301];
  }

  return null;
}

function nextRedirect(
  request: NextRequest,
  pathname: string,
): [string, 301 | 302] | null {
  const redirect = redirectPath(pathname);
  if (redirect) return redirect;

  const url = request.nextUrl.clone();
  url.pathname = pathname;
  const response = intlMiddleware(new NextRequest(url));
  const location = response.headers.get("location");
  if (location && response.status >= 300 && response.status < 400) {
    return [new URL(location, url).pathname, 301];
  }
  return null;
}

function prefixedQuizRedirectPath(
  locale: PrefixedLocale,
  pathname: string,
): null | string {
  if (
    pathname === "/quiz/gvelis-identifikacia" ||
    pathname === "/quiz/romeli-gvelia" ||
    pathname === "/quiz/which-snake"
  ) {
    if (locale === "ru") return "/ru/quiz/kakaya-zmeya";
    if (locale === "tr") return "/tr/quiz/hangi-yilan";
    return "/en/quiz/which-snake";
  }

  if (
    pathname === "/quiz/romeli-xvlikia" ||
    pathname === "/quiz/which-lizard"
  ) {
    if (locale === "ru") return "/ru/quiz/kakaya-yashcheritsa";
    if (locale === "tr") return "/tr/quiz/hangi-kertenkele";
    return "/en/quiz/which-lizard";
  }

  return null;
}

function redirectPath(pathname: string): [string, 301 | 302] | null {
  const configuredRedirect = configuredRedirectPath(pathname);
  if (configuredRedirect) {
    return configuredRedirect;
  }

  const photographer = legacyPhotographerRedirectPath(pathname);
  if (photographer) return [photographer, 301];

  if (pathname === "/moriebi") return ["/morieli", 301];

  const [, , legacyLocale, legacySlug] =
    pathname.match(
      new RegExp(`^(\\/(${PREFIX_SEGMENT}))?\\/species\\/([^/]+)$`),
    ) ?? [];
  if (legacySlug) {
    const id = resolveSpeciesId(legacySlug);
    if (id) {
      const locale = (legacyLocale ?? "ka") as AppLocale;
      return [speciesPath(locale, id), 301];
    }
  }

  const [, latinHub, latinHubSlug] =
    pathname.match(new RegExp(`^\\/(${HUB_SEGMENT})\\/([^/]+)$`)) ?? [];
  if (latinHub && latinHubSlug) {
    const id = resolveSpeciesIdInHub(latinHub as GroupHubId, latinHubSlug);
    if (id) {
      const next = speciesPath("ka", id);
      if (next !== pathname) return [next, 301];
    }
  }

  const [, kaHubLocale, prefixedKaHub, prefixedKaHubSlug] =
    pathname.match(
      new RegExp(`^\\/(${PREFIX_SEGMENT})\\/(${KA_HUB_SEGMENT})\\/([^/]+)$`),
    ) ?? [];
  const prefixedKaHubId = prefixedKaHub && KA_PREFIX_TO_HUB[prefixedKaHub];
  if (
    kaHubLocale &&
    prefixedKaHubId &&
    prefixedKaHubSlug &&
    isPrefixedLocale(kaHubLocale)
  ) {
    const locale = kaHubLocale;
    const id = resolveSpeciesIdInHub(prefixedKaHubId, prefixedKaHubSlug);
    if (id) {
      const next = speciesPath(locale, id);
      if (next !== pathname) return [next, 301];
    }
  }

  const [, hubLocale, prefixedHub, prefixedHubSlug] =
    pathname.match(
      new RegExp(`^\\/(${PREFIX_SEGMENT})\\/(${HUB_SEGMENT})\\/([^/]+)$`),
    ) ?? [];
  if (
    hubLocale &&
    prefixedHub &&
    prefixedHubSlug &&
    isPrefixedLocale(hubLocale)
  ) {
    const locale = hubLocale;
    const id = resolveSpeciesIdInHub(
      prefixedHub as GroupHubId,
      prefixedHubSlug,
    );
    if (id) {
      const next = speciesPath(locale, id);
      if (next !== pathname) return [next, 301];
    }
  }

  const [, kaHub, kaHubSlug] =
    pathname.match(new RegExp(`^\\/(${KA_HUB_SEGMENT})\\/([^/]+)$`)) ?? [];
  const kaHubId = kaHub && KA_PREFIX_TO_HUB[kaHub];
  if (kaHubId && kaHubSlug) {
    const id = resolveSpeciesIdInHub(kaHubId, kaHubSlug);
    if (id) {
      const next = speciesPath("ka", id);
      if (next !== pathname) return [next, 301];
    }
  }

  return null;
}

function redirectTo(
  request: NextRequest,
  pathname: string,
  status: 301 | 302 | 308 = 301,
) {
  const url = new URL(request.url);
  url.pathname = pathname;
  return NextResponse.redirect(url, status);
}

function resolveRedirects(
  request: NextRequest,
  pathname: string,
): [string, 301 | 302] {
  let target = pathname;
  let status: 301 | 302 = 301;
  const seen = new Set([target]);
  for (let redirect = nextRedirect(request, target); redirect;) {
    if (seen.has(redirect[0])) break;
    target = redirect[0];
    if (redirect[1] === 302) status = 302;
    seen.add(target);
    redirect = nextRedirect(request, target);
  }
  return [target, status];
}

function speciesPath(locale: AppLocale, id: string) {
  const hub = getSpeciesHubId(id);
  const slug = getSpeciesPublicSlug(id, locale);
  if (locale === "ka") return `/${KA_HUB[hub]}/${slug}`;
  return `/${locale}/${hub}/${slug}`;
}

export const config = {
  matcher: [
    "/((?!api|admin|_next|_vercel|.*\\..*).*)",
    {
      has: [{ type: "host", value: "www.reptiles.ge" }],
      source: "/:path*",
    },
  ],
};
