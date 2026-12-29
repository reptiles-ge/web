import { cache } from "react";

import type { GuideArticlePath } from "@/data/guideArticlePaths";
import type {
  GuideArticle,
  GuideArticleMessageKey,
} from "@/data/guideArticleTypes";
import type { GroupHubId } from "@/lib/groupHubs";

import { createApiClient } from "@/lib/apiClient";
import { MAX_PAGE_SIZE } from "@/lib/pagination";
import { speciesFetchOptions } from "@/lib/speciesApiFetch";

export type GuideArticleSummary = Omit<
  GuideArticle,
  "copy" | "images" | "messageKey" | "pathname" | "sources"
> & {
  copy: Record<
    keyof GuideArticle["copy"],
    Pick<GuideArticle["copy"]["ka"], "description" | "metaTitle" | "title">
  >;
  messageKey?: GuideArticleMessageKey;
  pathname: `/guides/${string}` | GuideArticlePath;
  publishedAt: string;
  updatedAt: string;
};

export type PublishedGuide = Omit<GuideArticle, "messageKey" | "pathname"> &
  Pick<
    GuideArticleSummary,
    "messageKey" | "pathname" | "publishedAt" | "updatedAt"
  >;

const guideFetchOptions = () => speciesFetchOptions(["guides"]);

export const getPublishedGuides = cache(
  async (): Promise<GuideArticleSummary[]> => {
    const api = createApiClient();
    const items: GuideArticleSummary[] = [];
    let page = 1;
    while (true) {
      const response = await api.v1.guides.$get(
        {
          header: { "x-locale": "ka" },
          query: { limit: String(MAX_PAGE_SIZE), page: String(page) },
        },
        guideFetchOptions(),
      );
      if (!response.ok)
        throw new Error(`Guide catalog API answered ${response.status}`);
      const result = await response.json();
      items.push(...(result.data as GuideArticleSummary[]));
      if (page >= result.pageCount) return items;
      page += 1;
    }
  },
);

export const getPublishedGuide = cache(
  async (id: string): Promise<null | PublishedGuide> => {
    const response = await createApiClient().v1.guides[":id"].$get(
      { param: { id } },
      guideFetchOptions(),
    );
    const status: number = response.status;
    if (status === 404) return null;
    if (!response.ok)
      throw new Error(`Guide API answered ${response.status} for ${id}`);
    return (await response.json()).data as PublishedGuide;
  },
);

export const getPublishedGuideByPath = cache(
  async (pathname: GuideArticlePath) => {
    const found = (await getPublishedGuides()).find(
      (guide) => guide.pathname === pathname,
    );
    return found ? getPublishedGuide(found.id) : null;
  },
);

export async function getPublishedGuidesForHub(hubId: GroupHubId) {
  return (await getPublishedGuides()).filter(
    (article) => article.parentHub === hubId,
  );
}
