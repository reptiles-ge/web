import type { PageParams } from "@/lib/pagination";

import { checkAdminResponse, checkAdminSave } from "./adminResponse";
import { api } from "./apiClient";
import { toQueryParams } from "./pagination";

export type GuideDraftState = "approved" | "pending" | "rejected";

export async function decideGuideDraft(
  id: string,
  decision: "approved" | "rejected",
) {
  const response = await api.v1.admin["guide-drafts"][":id"].decision.$post({
    json: { decision },
    param: { id },
  });
  await checkAdminSave(response, "Cannot review the draft");
  return (await response.json()).data;
}

export async function fetchGuideDraft(id: string) {
  const response = await api.v1.admin["guide-drafts"][":id"].$get({
    param: { id },
  });
  checkAdminResponse(response, "Cannot load the guide draft");
  return (await response.json()).data;
}

export async function fetchGuideDrafts(
  page: PageParams & { state?: GuideDraftState },
) {
  const response = await api.v1.admin["guide-drafts"].$get({
    query: toQueryParams(page),
  });
  checkAdminResponse(response, "Cannot load guide drafts");
  return response.json();
}
