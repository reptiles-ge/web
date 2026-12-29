import { Hono } from "hono";

import type { ApiEnv } from "../env";

import {
  decideGuideDraft,
  listGuideDrafts,
  readGuideDraft,
} from "../db/guideDrafts";
import { NO_STORE } from "../lib/cache";
import { ApiError } from "../lib/errors";
import { clearCaches } from "../lib/revalidateSite";
import { scheduleCacheClear } from "../lib/scheduledCacheClear";
import { validate } from "../lib/validate";
import { rateLimitAdmin } from "../middleware/rateLimitAdmin";
import { requireAdmin } from "../middleware/requireAdmin";
import { requireAdminSession } from "../middleware/requireAdminSession";
import { requireSiteOrigin } from "../middleware/requireSiteOrigin";
import {
  guideDraftDecision,
  guideDraftParam,
  guideDraftQuery,
} from "../schemas/guide";

export const adminGuideDrafts = new Hono<ApiEnv>()
  .get("/", requireAdmin, validate("query", guideDraftQuery), async (c) => {
    const { state, ...page } = c.req.valid("query");
    c.header("Cache-Control", NO_STORE);
    return c.json(await listGuideDrafts(c.env.DB, state, page), 200);
  })
  .get("/:id", requireAdmin, validate("param", guideDraftParam), async (c) => {
    const draft = await readGuideDraft(c.env.DB, c.req.valid("param").id);
    if (!draft) throw new ApiError(404, "not_found", "Guide draft not found");
    c.header("Cache-Control", NO_STORE);
    return c.json({ data: draft }, 200);
  })
  .post(
    "/:id/decision",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", guideDraftParam),
    validate("json", guideDraftDecision),
    async (c) => {
      const { id } = c.req.valid("param");
      const { decision } = c.req.valid("json");
      const result = await decideGuideDraft(
        c.env.DB,
        id,
        decision,
        c.var.user!.name,
        new Date().toISOString(),
      );
      if (!result) {
        if (!(await readGuideDraft(c.env.DB, id)))
          throw new ApiError(404, "not_found", "Guide draft not found");
        throw new ApiError(
          409,
          "version_conflict",
          "The guide changed or this draft has already been reviewed",
        );
      }
      const cacheCleared =
        decision === "approved" ? await clearCaches(c.env, ["guides"]) : null;
      if (cacheCleared === false) await scheduleCacheClear(c.env);
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { cacheCleared, id, state: decision } }, 200);
    },
  );
