import { Hono } from "hono";
import { z } from "zod";

import type { ApiEnv } from "../env";

import { listAdminGuides, readGuide, saveGuide } from "../db/guides";
import { NO_STORE } from "../lib/cache";
import { ApiError } from "../lib/errors";
import { clearCaches, ensureSiteRevalidated } from "../lib/revalidateSite";
import { scheduleCacheClear } from "../lib/scheduledCacheClear";
import { validate } from "../lib/validate";
import { rateLimitAdmin } from "../middleware/rateLimitAdmin";
import { requireAdmin } from "../middleware/requireAdmin";
import { requireAdminSession } from "../middleware/requireAdminSession";
import { requireSiteOrigin } from "../middleware/requireSiteOrigin";
import { pageQuery } from "../schemas/common";
import { guideInput, guideParam } from "../schemas/guide";

export const adminGuides = new Hono<ApiEnv>()
  .get(
    "/",
    requireAdmin,
    validate(
      "query",
      pageQuery.extend({ q: z.string().trim().max(160).optional() }),
    ),
    async (c) => {
      const { q, ...page } = c.req.valid("query");
      const result = await listAdminGuides(c.env.DB, page, q);
      c.header("Cache-Control", NO_STORE);
      return c.json(result, 200);
    },
  )
  .get("/:id", requireAdmin, validate("param", guideParam), async (c) => {
    const result = await readGuide(c.env.DB, c.req.valid("param").id, false);
    if (!result) throw new ApiError(404, "not_found", "Guide not found");
    c.header("Cache-Control", NO_STORE);
    return c.json({ data: result }, 200);
  })
  .post(
    "/revalidate",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    async (c) => {
      await ensureSiteRevalidated(clearCaches(c.env, ["guides"]));
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { tags: ["guides"] } }, 200);
    },
  )
  .post(
    "/",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("json", guideInput),
    async (c) => {
      const { article, expectedVersion, status } = c.req.valid("json");
      if (
        expectedVersion === 0 &&
        (article.id === "new" ||
          article.pathname !== `/guides/${article.id}` ||
          article.messageKey)
      ) {
        throw new ApiError(
          400,
          "invalid_request",
          "New guides must use their own guide URL",
        );
      }
      const previous = await readGuide(c.env.DB, article.id, false);
      if (previous && previous.article.messageKey !== article.messageKey) {
        throw new ApiError(
          400,
          "invalid_request",
          "Guide navigation metadata cannot be changed",
        );
      }
      const now = new Date().toISOString();
      if (!(await saveGuide(c.env.DB, article, status, expectedVersion, now))) {
        throw new ApiError(
          409,
          "version_conflict",
          "A newer version exists or this guide ID is already in use",
        );
      }
      const affectsSite =
        status === "published" || previous?.status === "published";
      const cacheCleared = affectsSite
        ? await clearCaches(c.env, ["guides"])
        : null;
      if (cacheCleared === false) await scheduleCacheClear(c.env);
      c.header("Cache-Control", NO_STORE);
      return c.json(
        {
          data: { cacheCleared, id: article.id, version: expectedVersion + 1 },
        },
        200,
      );
    },
  );
