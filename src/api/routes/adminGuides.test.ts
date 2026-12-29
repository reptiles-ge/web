import { describe, expect, it, vi } from "vitest";

import { getGuideArticles } from "../../../tests/fixtures/guideArticles";
import { app } from "../app";
import { adminSessionHeaders } from "../testing/adminSession";
import { createTestDatabase } from "../testing/sqliteDatabase";

describe("/v1/admin/guides", () => {
  it("creates a draft and requires review to publish it", async () => {
    const { db, sqlite } = createTestDatabase();
    const siteFetch = vi.fn(async () => new Response(null, { status: 204 }));
    const env = {
      ALLOWED_ORIGINS: "https://admin.reptiles.ge",
      DB: db,
      REVALIDATE_TOKEN: "test-token",
      SITE: { fetch: siteFetch },
    };
    const session = await adminSessionHeaders(sqlite);
    const id = "test-guide";
    const slug = `/guides/${id}`;
    const {
      messageKey: _messageKey,
      publishedAt: _publishedAt,
      updatedAt: _updatedAt,
      ...source
    } = getGuideArticles()[0]!;
    const article = { ...source, id, pathname: slug };
    const admin = "/v1/admin/guides";
    const publicDetail = `/v1/guides/${id}`;
    const headers = {
      "Content-Type": "application/json",
      Origin: "https://admin.reptiles.ge",
    };
    const post = (
      expectedVersion: number,
      status: "draft" | "published",
      data = article,
      signedIn = true,
    ) =>
      app.request(
        admin,
        {
          body: JSON.stringify({ article: data, expectedVersion, status }),
          headers: signedIn ? { ...headers, ...session } : headers,
          method: "POST",
        },
        env,
      );

    expect((await app.request(admin, {}, env)).status).toBe(401);
    expect((await post(0, "draft", article, false)).status).toBe(401);
    expect(
      (
        await post(0, "draft", {
          ...article,
          pathname: "/snakes/gvelis-nakbeni",
        })
      ).status,
    ).toBe(400);
    expect((await post(0, "draft")).status).toBe(200);
    expect((await app.request(publicDetail, {}, env)).status).toBe(404);
    expect(siteFetch).not.toHaveBeenCalled();
    const found = await app.request(
      `${admin}?q=test-guide`,
      { headers: session },
      env,
    );
    expect(((await found.json()) as { total: number }).total).toBe(1);
    expect(
      (await app.request(`${admin}/${id}`, { headers: session }, env)).status,
    ).toBe(200);
    const review = await post(1, "published");
    expect(review.status).toBe(200);
    expect(
      ((await review.json()) as { data: { draftId: string } }).data.draftId,
    ).toBeTruthy();
    expect((await app.request(publicDetail, {}, env)).status).toBe(404);
    expect(siteFetch).not.toHaveBeenCalled();
  });
});
