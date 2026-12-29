import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import type { GuideArticle } from "@/data/guideArticleTypes";
import type { GroupHubId } from "@/lib/groupHubs";

const sqlite = new DatabaseSync(":memory:");
sqlite.exec(
  readFileSync(
    new URL("../../migrations/api/0033_guide_articles.sql", import.meta.url),
    "utf8",
  ),
);
const articles = sqlite
  .prepare(
    `SELECT metadata, copy_en, copy_ka, copy_ru, copy_tr, published_at, updated_at
  FROM guide_articles ORDER BY rowid`,
  )
  .all()
  .map((row) => ({
    ...(JSON.parse(String(row.metadata)) as Omit<GuideArticle, "copy">),
    copy: {
      en: JSON.parse(String(row.copy_en)) as GuideArticle["copy"]["en"],
      ka: JSON.parse(String(row.copy_ka)) as GuideArticle["copy"]["ka"],
      ru: JSON.parse(String(row.copy_ru)) as GuideArticle["copy"]["ru"],
      tr: JSON.parse(String(row.copy_tr)) as GuideArticle["copy"]["tr"],
    },
    publishedAt: String(row.published_at),
    updatedAt: String(row.updated_at),
  })) as Array<GuideArticle & { publishedAt: string; updatedAt: string }>;
sqlite.close();

export function getGuideArticles() {
  return articles;
}

export function getGuideArticlesForHub(hubId: GroupHubId) {
  return articles.filter((article) => article.parentHub === hubId);
}
