import { Hono } from "hono";

import type { ApiEnv } from "../env";

import { listPublishedGuides, readGuide } from "../db/guides";
import { edgeCache, PUBLIC_CACHE } from "../lib/cache";
import { ApiError } from "../lib/errors";
import { validate } from "../lib/validate";
import { localeHeader, pageQuery } from "../schemas/common";
import { guideParam } from "../schemas/guide";

export const guides = new Hono<ApiEnv>()
  .use(edgeCache("reptiles-api-guides", ["guides"]))
  .get(
    "/",
    validate("header", localeHeader),
    validate("query", pageQuery),
    async (c) => {
      const locale = c.req.valid("header")["x-locale"];
      const result = await listPublishedGuides(c.env.DB, c.req.valid("query"));
      c.header("Cache-Control", PUBLIC_CACHE);
      return c.json({ ...result, locale }, 200);
    },
  )
  .get("/:id", validate("param", guideParam), async (c) => {
    const result = await readGuide(c.env.DB, c.req.valid("param").id, true);
    if (!result?.publishedAt)
      throw new ApiError(404, "not_found", "Guide not found");
    c.header("Cache-Control", PUBLIC_CACHE);
    return c.json(
      {
        data: {
          ...result.article,
          publishedAt: result.publishedAt,
          updatedAt: result.updatedAt,
        },
      },
      200,
    );
  });
