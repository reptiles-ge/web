import type { GuideArticlePath } from "@/data/guideArticlePaths";

import { guideArticleRoute } from "@/data/guideArticleRoutes";

export function guideArticleHref(article: { id: string; pathname: string }) {
  if (article.pathname === `/guides/${article.id}`) {
    return {
      params: { slug: article.id },
      pathname: "/guides/[slug]" as const,
    };
  }
  return guideArticleRoute(article.pathname as GuideArticlePath);
}
