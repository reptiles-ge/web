import type { PrefixedLocale } from "./localeMeta";

import { GUIDE_ARTICLE_ROUTES } from "../data/guideArticleRoutes";
import { pathnames } from "./pathnames";

export function guideArticleRedirects() {
  const ka: Record<string, string> = {};
  const prefixed: Record<PrefixedLocale, Record<string, string>> = {
    en: {},
    ru: {},
    tr: {},
  };

  for (const [legacy, entry] of Object.entries(GUIDE_ARTICLE_ROUTES)) {
    const target = pathnames[entry.route];
    const sources = [
      legacy,
      entry.legacyKa,
      entry.legacyLatin,
      entry.route,
      target.ka,
      target.en,
      target.tr,
    ];
    for (const from of sources) {
      if (from !== target.ka) ka[from] = target.ka;
    }
    for (const locale of ["en", "ru", "tr"] as const) {
      for (const from of sources) {
        if (from !== target[locale]) prefixed[locale][from] = target[locale];
      }
    }
  }

  const bear = pathnames["/guides/datvtan-shekhvedra"];
  for (const from of [
    "/mammals/datvi-shekhvedra",
    "/dzuzumtsovrebi/datvi-shekhvedra",
    "/mammals/bear-encounter",
    "/guides/datvi-shekhvedra",
    "/gidebi/datvi-shekhvedra",
    "/rehberler/datvi-shekhvedra",
  ]) {
    ka[from] = bear.ka;
    for (const locale of ["en", "ru", "tr"] as const) {
      prefixed[locale][from] = bear[locale];
    }
  }
  return { ka, prefixed };
}
