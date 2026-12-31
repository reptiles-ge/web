import type { GuideAudienceId } from "@/lib/guideAudiences";
import type { PageParams } from "@/lib/pagination";

import { checkAdminResponse, checkAdminSave } from "./adminResponse";
import { api } from "./apiClient";
import { toQueryParams } from "./pagination";

export const audienceLabels: Record<GuideAudienceId, string> = {
  anglers: "Anglers",
  hikers: "Hikers",
  hunters: "Hunters",
};

export type GuideDocument = Awaited<
  ReturnType<typeof fetchAdminGuide>
>["article"];

export async function clearGuideCache() {
  const response = await api.v1.admin.guides.revalidate.$post();
  await checkAdminSave(response, "Cannot clear the guide cache");
}

export async function fetchAdminGuide(id: string) {
  const response = await api.v1.admin.guides[":id"].$get({ param: { id } });
  checkAdminResponse(response, "Cannot load the guide");
  return (await response.json()).data;
}

export async function fetchAdminGuides(page: PageParams & { q?: string }) {
  const response = await api.v1.admin.guides.$get({
    query: toQueryParams(page),
  });
  checkAdminResponse(response, "Cannot load guides");
  return response.json();
}

export async function saveAdminGuide(
  article: GuideDocument,
  expectedVersion: number,
  status: "draft" | "published",
) {
  const response = await api.v1.admin.guides.$post({
    json: { article, expectedVersion, status },
  });
  await checkAdminSave(response, "Cannot save the guide");
  return (await response.json()).data;
}
