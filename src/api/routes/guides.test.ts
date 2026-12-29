import { describe, expect, it } from "vitest";

import { getGuideArticles } from "../../../tests/fixtures/guideArticles";
import { app } from "../app";
import { createTestDatabase } from "../testing/sqliteDatabase";

describe("/v1/guides", () => {
  it("lists the migrated published guides and preserves their full copy", async () => {
    const { db } = createTestDatabase();
    const env = { DB: db };
    const articles = getGuideArticles();
    const listResponse = await app.request("/v1/guides?limit=1", {}, env);
    expect(listResponse.status).toBe(200);
    const list = (await listResponse.json()) as {
      data: Array<{ copy: { ka: unknown } }>;
      total: number;
    };
    expect(list.total).toBe(articles.length);
    expect(list.data).toHaveLength(1);
    expect(list.data[0]?.copy.ka).not.toHaveProperty("sections");

    for (const article of articles) {
      const response = await app.request(`/v1/guides/${article.id}`, {}, env);
      expect(response.status).toBe(200);
      expect(((await response.json()) as { data: unknown }).data).toEqual(
        article,
      );
    }

    expect((await app.request("/v1/guides?limit=0", {}, env)).status).toBe(400);
    expect(
      (await app.request("/v1/guides/unknown-guide", {}, env)).status,
    ).toBe(404);
  });
});
