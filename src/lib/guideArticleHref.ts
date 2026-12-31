import type { GuideArticlePath } from "@/data/guideArticlePaths";

import { guideArticleRoute } from "@/data/guideArticleRoutes";

const bearGuideId = "datvi-shekhvedra";
const bearGuideSlug = "datvtan-shekhvedra";

export function guideArticleHref(article: { id: string; pathname: string }) {
  if (article.pathname === `/guides/${article.id}`) {
    return {
      params: { slug: article.id === bearGuideId ? bearGuideSlug : article.id },
      pathname: "/guides/[slug]" as const,
    };
  }
  return guideArticleRoute(article.pathname as GuideArticlePath);
}

export function managedGuideId(slug: string) {
  return slug === bearGuideSlug ? bearGuideId : slug;
}
