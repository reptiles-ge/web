import type { AppLocale } from "@/i18n/routing";

import { slugify, transliterateKa } from "@/lib/slugify";

export type {
  GuideArticle,
  GuideArticleImage,
  GuideArticleSection,
} from "@/data/guideArticleTypes";

export function guideArticleSectionAnchor(heading: string, locale: AppLocale) {
  return slugify(locale === "ka" ? transliterateKa(heading) : heading);
}
