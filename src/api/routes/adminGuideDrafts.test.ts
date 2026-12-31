import { describe, expect, it, vi } from "vitest";

import { getGuideArticles } from "../../../tests/fixtures/guideArticles";
import { app } from "../app";
import { adminSessionHeaders } from "../testing/adminSession";
import { createTestDatabase } from "../testing/sqliteDatabase";

describe("/v1/admin/guide-drafts", () => {
  it("keeps the public guide unchanged until approval and rejects stale approvals", async () => {
    const { db, sqlite } = createTestDatabase();
    const siteFetch = vi.fn(async () => new Response(null, { status: 204 }));
    const env = {
      ALLOWED_ORIGINS: "https://admin.reptiles.ge",
      DB: db,
      REVALIDATE_TOKEN: "test-token",
      SITE: { fetch: siteFetch },
    };
    const editor = await adminSessionHeaders(sqlite);
    const reviewer = await adminSessionHeaders(sqlite);
    const {
      publishedAt: _publishedAt,
      updatedAt: _updatedAt,
      ...article
    } = getGuideArticles()[0]!;
    const root = "/v1/admin/guide-drafts";
    const post = (url: string, body: unknown, session = editor) =>
      app.request(
        url,
        {
          body: JSON.stringify(body),
          headers: {
            ...session,
            "Content-Type": "application/json",
            Origin: "https://admin.reptiles.ge",
          },
          method: "POST",
        },
        env,
      );
    const publicTitle = async () => {
      const response = await app.request(`/v1/guides/${article.id}`, {}, env);
      const body = (await response.json()) as {
        data: { copy: { ka: { title: string } } };
      };
      return body.data.copy.ka.title;
    };
    const propose = async (expectedVersion: number, title: string) => {
      const proposed = {
        ...article,
        audiences: ["hikers", "hunters"],
        copy: { ...article.copy, ka: { ...article.copy.ka, title } },
      };
      const response = await post("/v1/admin/guides", {
        article: proposed,
        expectedVersion,
        status: "published",
      });
      expect(response.status).toBe(200);
      const body = (await response.json()) as { data: { draftId: string } };
      return body.data.draftId;
    };
    const decide = (id: string, decision: "approved" | "rejected") =>
      post(`${root}/${id}/decision`, { decision }, reviewer);
    const catalogEntry = async () => {
      const result = await app.request("/v1/guides?limit=100", {}, env);
      const body = (await result.json()) as {
        data: Array<{ audiences?: string[]; id: string }>;
      };
      return body.data.find((item) => item.id === article.id);
    };
    for (const audiences of [["hikers", "hikers"], ["unknown"]]) {
      expect(
        (
          await post("/v1/admin/guides", {
            article: { ...article, audiences },
            expectedVersion: 1,
            status: "published",
          })
        ).status,
      ).toBe(400);
    }
    const first = await propose(1, "განახლებული გიდის სათაური");
    const parallel = await propose(1, "სხვა შეთავაზება");
    expect(await publicTitle()).toBe(article.copy.ka.title);
    expect(await catalogEntry()).not.toHaveProperty("audiences");
    expect(siteFetch).not.toHaveBeenCalled();
    expect((await app.request(root, {}, env)).status).toBe(401);
    const list = await app.request(root, { headers: reviewer }, env);
    expect(((await list.json()) as { total: number }).total).toBe(2);
    expect(
      (await app.request(`${root}/${first}`, { headers: reviewer }, env))
        .status,
    ).toBe(200);
    expect(
      (await app.request(`${root}/invalid`, { headers: reviewer }, env)).status,
    ).toBe(400);
    expect((await decide(crypto.randomUUID(), "approved")).status).toBe(404);
    expect((await decide(first, "approved")).status).toBe(200);
    expect(await publicTitle()).toBe("განახლებული გიდის სათაური");
    expect(await catalogEntry()).toMatchObject({
      audiences: ["hikers", "hunters"],
    });
    expect((await decide(parallel, "approved")).status).toBe(409);
    expect((await decide(first, "rejected")).status).toBe(409);
    expect((await decide(parallel, "rejected")).status).toBe(200);
    expect(await publicTitle()).toBe("განახლებული გიდის სათაური");
    expect(siteFetch).toHaveBeenCalledTimes(1);
  });
});
