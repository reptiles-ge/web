import type { GuideArticlePath } from "@/data/guideArticlePaths";

export function guideArticleHref(article: { id: string; pathname: string }) {
  if (article.pathname === `/guides/${article.id}`) {
    return {
      params: { slug: article.id },
      pathname: "/guides/[slug]" as const,
    };
  }
  return article.pathname as GuideArticlePath;
}
