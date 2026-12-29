import type { DatabaseSync } from "node:sqlite";

import { beforeEach, describe, expect, it, vi } from "vitest";

import type { NewsArticle } from "@/data/newsTypes";

import type { ApiBindings } from "../env";

import { NEWS_ARTICLES } from "../../../tests/fixtures/newsArticlesSnapshot";
import { app } from "../app";
import { readNewsRecords } from "../db/news";
import { readPendingCacheClear } from "../db/pendingCacheClear";
import {
  ADMIN_SESSION_COOKIE,
  adminSessionHeaders,
} from "../testing/adminSession";
import { type ErrorBody, requestJson } from "../testing/request";
import {
  createNewsTestDatabase,
  createSpeciesTestDatabase,
} from "../testing/sqliteDatabase";

const TOKEN = "test-token";

const article = NEWS_ARTICLES.find((item) => item.image && item.gallery)!;

let sqlite: DatabaseSync;
let env: ApiBindings;
let siteFetch: ReturnType<
  typeof vi.fn<(request: Request) => Promise<Response>>
>;

function useDatabase(database: ReturnType<typeof createSpeciesTestDatabase>) {
  sqlite = database.sqlite;
  siteFetch = vi.fn<(request: Request) => Promise<Response>>(
    async () => new Response(null, { status: 204 }),
  );
  env = {
    API_WRITE_TOKEN: TOKEN,
    DB: database.db,
    REVALIDATE_TOKEN: "site-secret",
    SITE: { fetch: siteFetch },
  };
}

beforeEach(() => useDatabase(createSpeciesTestDatabase()));

function post(path: string, body: unknown, token: null | string = TOKEN) {
  return requestJson<ErrorBody & { data: Record<string, unknown> }>(
    `/v1/admin/news${path}`,
    env,
    {
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      method: "POST",
    },
  );
}

const create = (value: unknown = article, query = "") =>
  post(query, {
    actor: "nika",
    article: value,
    source: "import",
    summary: "Import from MDX",
  });

const publish = (slug: string, expectedVersion: number) =>
  post(`/${slug}/status`, {
    actor: "nika",
    expectedVersion,
    source: "admin",
    status: "published",
    summary: "Publish",
  });

function count(table: string) {
  return (
    sqlite.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }
  ).n;
}

describe("POST /v1/admin/news", () => {
  it("needs the write token", async () => {
    expect((await create()).response.status).toBe(201);
    const { body, response } = await post(
      "",
      { actor: "nika", article, source: "import", summary: "x" },
      null,
    );
    expect(response.status).toBe(401);
    expect(body.error.code).toBe("unauthorized");
  });

  it("checks an article without saving it on a dry run", async () => {
    const { body, response } = await create(article, "?dryRun=true");
    expect(response.status).toBe(200);
    expect(body.data).toEqual({
      dryRun: true,
      id: article.id,
      status: "draft",
      version: null,
    });
    expect(count("news_articles")).toBe(0);
  });

  it("creates the article as a draft with its first revision", async () => {
    const { body, response } = await create();
    expect(response.status).toBe(201);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(body.data).toEqual({
      dryRun: false,
      id: article.id,
      status: "draft",
      version: 1,
    });
    const [saved] = await readNewsRecords(env.DB, article.id);
    expect(saved?.position).toBe(0);
    expect(saved?.article.status).toBe("draft");
    expect(saved?.article.copy).toEqual(article.copy);
    expect(saved?.article.image?.credit?.photographer).toBe(
      article.image?.credit?.photographer,
    );
    expect(
      sqlite.prepare("SELECT version, actor, source FROM news_revisions").all(),
    ).toEqual([{ actor: "nika", source: "import", version: 1 }]);
    const hidden = await requestJson<ErrorBody>(`/v1/news/${article.id}`, env);
    expect(hidden.response.status).toBe(404);
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("adds a new article after the existing ones", async () => {
    useDatabase(createNewsTestDatabase());
    const fresh: NewsArticle = {
      ...article,
      id: "test-news",
      slug: "test-news",
    };
    expect((await create(fresh)).response.status).toBe(201);
    const [saved] = await readNewsRecords(env.DB, "test-news");
    expect(saved?.position).toBe(NEWS_ARTICLES.length);
  });

  it("refuses an existing slug", async () => {
    await create();
    const { body, response } = await create();
    expect(response.status).toBe(409);
    expect(body.error.code).toBe("conflict");
    expect(count("news_articles")).toBe(1);
  });

  it("refuses an invalid article and lists the problems", async () => {
    const missingKa = await create({
      ...article,
      copy: { en: article.copy.en },
    });
    expect(missingKa.response.status).toBe(400);
    expect(missingKa.body.error.code).toBe("invalid_request");

    const unknown = await create({
      ...article,
      relatedSpeciesIds: [...article.relatedSpeciesIds, "no-such-species"],
    });
    expect(unknown.response.status).toBe(400);
    expect(unknown.body.error.details).toContainEqual({
      message: "Unknown species no-such-species",
      path: "article.relatedSpeciesIds",
    });
    expect(count("news_articles")).toBe(0);
  });
});

describe("POST /v1/admin/news/:slug/status", () => {
  it("publishes a draft, schedules a cache clear and serves it", async () => {
    await create();
    const { body, response } = await publish(article.id, 1);
    expect(response.status).toBe(200);
    expect(body.data).toEqual({
      id: article.id,
      status: "published",
      version: 2,
    });
    const served = await requestJson<{ data: { title: string } }>(
      `/v1/news/${article.id}`,
      env,
    );
    expect(served.response.status).toBe(200);
    expect(served.body.data.title).toBe(article.copy.ka.title);
    expect(siteFetch).not.toHaveBeenCalled();
    expect(await readPendingCacheClear(env.DB)).not.toBeNull();
    expect(
      sqlite
        .prepare("SELECT version, source FROM news_revisions ORDER BY version")
        .all(),
    ).toEqual([
      { source: "import", version: 1 },
      { source: "admin", version: 2 },
    ]);
  });

  it("refuses a stale version and an unknown slug", async () => {
    await create();
    const stale = await publish(article.id, 2);
    expect(stale.response.status).toBe(409);
    expect(stale.body.error).toMatchObject({
      code: "version_conflict",
      details: { currentVersion: 1 },
    });
    const missing = await publish("no-such-article", 1);
    expect(missing.response.status).toBe(404);
    expect(siteFetch).not.toHaveBeenCalled();
  });
});

type AdminNewsList = {
  data: Array<{
    id: string;
    image: null | string;
    lastEditedAt: null | string;
    locales: string[];
    photoCount: number;
    publishedAt: string;
    series: null | string;
    status: string;
    title: { en: null | string; ka: null | string };
    updatedAt: null | string;
    version: number;
  }>;
  total: number;
};

function list(
  headers: Record<string, string> = { Authorization: `Bearer ${TOKEN}` },
  query = "",
) {
  return requestJson<AdminNewsList & ErrorBody>(`/v1/admin/news${query}`, env, {
    headers,
  });
}

describe("GET /v1/admin/news", () => {
  it("lists every article newest first with its admin fields", async () => {
    useDatabase(createNewsTestDatabase());
    const { body, response } = await list();
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    const order = sqlite
      .prepare(
        "SELECT id FROM news_articles ORDER BY published_at DESC, position",
      )
      .all() as Array<{ id: string }>;
    expect(body.data.map(({ id }) => id)).toEqual(order.map(({ id }) => id));
    expect(body.total).toBe(order.length);
    const item = body.data.find(({ id }) => id === article.id)!;
    expect(item).toEqual({
      id: article.id,
      image: article.image?.src ?? null,
      lastEditedAt: null,
      locales: ["ka", "en", "ru", "tr"].filter(
        (locale) => locale in article.copy,
      ),
      photoCount: article.gallery?.length ?? 0,
      publishedAt: article.publishedAt,
      series: article.series ?? null,
      status: article.status,
      title: { en: article.copy.en.title, ka: article.copy.ka.title },
      updatedAt: article.updatedAt ?? null,
      version: 1,
    });
  });

  it("pages, filters and searches articles", async () => {
    useDatabase(createNewsTestDatabase());
    const auth = { Authorization: `Bearer ${TOKEN}` };
    const order = sqlite
      .prepare(
        "SELECT id, series_id FROM news_articles ORDER BY published_at DESC, position",
      )
      .all() as Array<{ id: string; series_id: null | string }>;
    const second = await list(auth, "?limit=1&page=2");
    expect(second.body).toMatchObject({
      limit: 1,
      page: 2,
      pageCount: order.length,
      total: order.length,
    });
    expect(second.body.data.map(({ id }) => id)).toEqual([order[1]!.id]);
    const series = order.find((row) => row.series_id)!.series_id!;
    const inSeries = await list(auth, `?series=${series}`);
    expect(inSeries.body.data.map(({ id }) => id)).toEqual(
      order.filter((row) => row.series_id === series).map(({ id }) => id),
    );
    const drafts = await list(auth, "?status=draft");
    expect(drafts.body).toMatchObject({ data: [], total: 0 });
    for (const q of [
      article.id,
      article.copy.ka.title,
      article.copy.en.title,
    ]) {
      const found = await list(auth, `?q=${encodeURIComponent(q)}`);
      expect(found.body.data.map(({ id }) => id)).toContain(article.id);
    }
    expect((await list(auth, "?series=unknown")).response.status).toBe(400);
  });

  it("shows a draft with its last revision", async () => {
    expect((await create()).response.status).toBe(201);
    const { body } = await list();
    expect(body.data).toHaveLength(1);
    expect(body.data[0]).toMatchObject({
      id: article.id,
      status: "draft",
      version: 1,
    });
    expect(body.data[0]!.lastEditedAt).toEqual(expect.any(String));
  });

  it("lets a signed-in admin read the list, but not write", async () => {
    const session = await adminSessionHeaders(sqlite);
    expect((await list(session)).response.status).toBe(200);
    const write = await requestJson<ErrorBody>("/v1/admin/news", env, {
      body: JSON.stringify({}),
      headers: { ...session, "Content-Type": "application/json" },
      method: "POST",
    });
    expect(write.response.status).toBe(401);
  });

  it("refuses everyone else", async () => {
    const cases: Array<[Record<string, string>, number]> = [
      [{}, 401],
      [{ Authorization: "Bearer wrong" }, 401],
      [{ Cookie: `${ADMIN_SESSION_COOKIE}=made-up` }, 401],
      [await adminSessionHeaders(sqlite, "editor"), 403],
    ];
    for (const [headers, status] of cases) {
      const { body, response } = await list(headers);
      expect(response.status).toBe(status);
      expect(body.data).toBeUndefined();
    }
  });

  it("stays out of the public API document", async () => {
    const response = await app.request("/v1/docs/openapi.json", {}, env);
    const document = (await response.json()) as { paths: object };
    expect(Object.keys(document.paths).join()).not.toContain("/admin/news");
  });
});

describe("POST /v1/admin/news/:slug/revalidate", () => {
  const ADMIN_ORIGIN = "https://admin.reptiles.ge";

  async function revalidate(
    slug: string,
    headers: Record<string, string> | undefined = undefined,
  ) {
    return requestJson<ErrorBody & { data: { id: string } }>(
      `/v1/admin/news/${slug}/revalidate`,
      env,
      {
        headers: headers ?? {
          ...(await adminSessionHeaders(sqlite)),
          Origin: ADMIN_ORIGIN,
        },
        method: "POST",
      },
    );
  }

  beforeEach(() => {
    useDatabase(createNewsTestDatabase());
    env.ALLOWED_ORIGINS = `https://reptiles.ge,${ADMIN_ORIGIN}`;
  });

  it("clears the news, author and list pages, but not the species profiles", async () => {
    const { body, response } = await revalidate(article.id);
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(body.data).toEqual({ id: article.id });
    expect(siteFetch).toHaveBeenCalledTimes(1);
    const [request] = siteFetch.mock.calls[0]!;
    expect(request.url).toBe("https://reptiles.ge/api/revalidate");
    expect(request.headers.get("Authorization")).toBe("Bearer site-secret");
    expect(JSON.parse(await request.clone().text())).toEqual({
      tags: ["species", "authors", "guides", "news"],
    });
  });

  it("answers 404 for an unknown article and 502 when the site fails", async () => {
    const missing = await revalidate("no-such-article");
    expect(missing.response.status).toBe(404);
    expect(siteFetch).not.toHaveBeenCalled();

    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    siteFetch.mockResolvedValue(new Response(null, { status: 500 }));
    const failed = await revalidate(article.id);
    expect(failed.response.status).toBe(502);
    expect(failed.body.error.code).toBe("site_unavailable");
    log.mockRestore();
  });

  it("needs an admin session from an allowed origin and is rate limited", async () => {
    const session = await adminSessionHeaders(sqlite);
    const cases: Array<[Record<string, string>, number]> = [
      [{ Origin: ADMIN_ORIGIN }, 401],
      [{ Authorization: `Bearer ${TOKEN}`, Origin: ADMIN_ORIGIN }, 401],
      [session, 403],
      [{ ...session, Origin: "https://evil.example" }, 403],
      [
        {
          ...(await adminSessionHeaders(sqlite, "editor")),
          Origin: ADMIN_ORIGIN,
        },
        403,
      ],
    ];
    for (const [headers, status] of cases) {
      expect((await revalidate(article.id, headers)).response.status).toBe(
        status,
      );
    }
    env.ADMIN_LIMITER = { limit: async () => ({ success: false }) };
    expect((await revalidate(article.id)).response.status).toBe(429);
    expect(siteFetch).not.toHaveBeenCalled();
  });
});

describe("POST /v1/admin/news/revalidate", () => {
  const ADMIN_ORIGIN = "https://admin.reptiles.ge";

  async function clearSection(headers?: Record<string, string>) {
    return requestJson<ErrorBody & { data: { tags: string[] } }>(
      "/v1/admin/news/revalidate",
      env,
      {
        headers: headers ?? {
          ...(await adminSessionHeaders(sqlite)),
          Origin: ADMIN_ORIGIN,
        },
        method: "POST",
      },
    );
  }

  beforeEach(() => {
    useDatabase(createNewsTestDatabase());
    env.ALLOWED_ORIGINS = `https://reptiles.ge,${ADMIN_ORIGIN}`;
  });

  it("clears the same pages as the scheduled clear", async () => {
    const { body, response } = await clearSection();
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(body.data).toEqual({ tags: ["news"] });
    const [request] = siteFetch.mock.calls[0]!;
    expect(request.url).toBe("https://reptiles.ge/api/revalidate");
    expect(JSON.parse(await request.clone().text())).toEqual({
      tags: ["species", "authors", "guides", "news"],
    });
  });

  it("answers 502 when the site fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    siteFetch.mockResolvedValue(new Response(null, { status: 500 }));
    const { body, response } = await clearSection();
    expect(response.status).toBe(502);
    expect(body.error.code).toBe("site_unavailable");
    log.mockRestore();
  });

  it("needs an admin session from an allowed origin and is rate limited", async () => {
    const session = await adminSessionHeaders(sqlite);
    for (const [headers, status] of [
      [{ Origin: ADMIN_ORIGIN }, 401],
      [{ Authorization: `Bearer ${TOKEN}`, Origin: ADMIN_ORIGIN }, 401],
      [session, 403],
      [{ ...session, Origin: "https://evil.example" }, 403],
    ] as Array<[Record<string, string>, number]>) {
      expect((await clearSection(headers)).response.status).toBe(status);
    }
    env.ADMIN_LIMITER = { limit: async () => ({ success: false }) };
    expect((await clearSection()).response.status).toBe(429);
    expect(siteFetch).not.toHaveBeenCalled();
  });
});

describe("admin news text edits", () => {
  const ADMIN_ORIGIN = "https://admin.reptiles.ge";

  beforeEach(() => {
    useDatabase(createNewsTestDatabase());
    env.ALLOWED_ORIGINS = `https://reptiles.ge,${ADMIN_ORIGIN}`;
  });

  async function read(slug: string, headers?: Record<string, string>) {
    return requestJson<
      ErrorBody & { data: { article: NewsArticle; version: number } }
    >(`/v1/admin/news/${slug}`, env, {
      headers: headers ?? (await adminSessionHeaders(sqlite)),
    });
  }

  async function edit(
    slug: string,
    body: unknown,
    headers?: Record<string, string>,
  ) {
    return requestJson<ErrorBody & { data: { id: string; version: number } }>(
      `/v1/admin/news/${slug}/copy`,
      env,
      {
        body: JSON.stringify(body),
        headers: {
          "Content-Type": "application/json",
          ...(headers ?? {
            ...(await adminSessionHeaders(sqlite)),
            Origin: ADMIN_ORIGIN,
          }),
        },
        method: "POST",
      },
    );
  }

  function firstParagraph(copy: NewsArticle["copy"]) {
    const block = copy.ka.sections
      .flatMap((section) => section.blocks)
      .find((item) => item.type === "p");
    if (!block) throw new Error("No paragraph");
    return block;
  }

  it("reads the whole article with its version", async () => {
    const { body, response } = await read(article.id);
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(body.data.version).toBe(1);
    expect(body.data.article.copy).toEqual(article.copy);
    expect(body.data.article.gallery?.length).toBe(article.gallery?.length);
    expect((await read("no-such-article")).response.status).toBe(404);
    expect((await read(article.id, {})).response.status).toBe(401);
  });

  it("keeps the update date when the text is saved unchanged", async () => {
    const before = (await read(article.id)).body.data.article;
    const { response } = await edit(article.id, {
      copy: structuredClone(article.copy),
      expectedVersion: 1,
      summary: "No change",
    });
    expect(response.status).toBe(200);
    expect((await read(article.id)).body.data.article.updatedAt).toBe(
      before.updatedAt,
    );
  });

  it("saves new text as a revision without touching photos or the site", async () => {
    const before = (await read(article.id)).body.data.article;
    const copy = structuredClone(article.copy);
    copy.ka.title = "ახალი სათაური";
    firstParagraph(copy).parts.unshift("ახალი ტექსტი. ");
    const { body, response } = await edit(article.id, {
      copy,
      expectedVersion: 1,
      summary: "Fix the title",
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(body.data).toEqual({ id: article.id, version: 2 });
    const after = (await read(article.id)).body;
    expect(after.data.version).toBe(2);
    expect(after.data.article.updatedAt).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+04:00$/,
    );
    expect(after.data.article).toEqual({
      ...before,
      copy,
      updatedAt: after.data.article.updatedAt,
    });
    expect(
      sqlite
        .prepare(
          "SELECT version, actor, source, summary FROM news_revisions WHERE article_id = ?",
        )
        .all(article.id),
    ).toEqual([
      { actor: "Admin", source: "admin", summary: "Fix the title", version: 2 },
    ]);
    expect(siteFetch).not.toHaveBeenCalled();

    const stale = await edit(article.id, {
      copy,
      expectedVersion: 1,
      summary: "Again",
    });
    expect(stale.response.status).toBe(409);
    expect(stale.body.error.code).toBe("version_conflict");
  });

  it("refuses a change to photos, sections, locales or links", async () => {
    const withoutFigure = structuredClone(article.copy);
    for (const section of withoutFigure.ka.sections) {
      const blocks = section.blocks.filter((item) => item.type !== "figure");
      section.blocks =
        blocks.length > 0 ? blocks : [{ parts: ["x"], type: "p" }];
    }
    const extraSection = structuredClone(article.copy);
    extraSection.ka.sections.push({
      blocks: [{ parts: ["x"], type: "p" }],
      heading: "x",
    });
    const noEnglish: Partial<NewsArticle["copy"]> = structuredClone(
      article.copy,
    );
    delete noEnglish.en;
    const unknownSpecies = structuredClone(article.copy);
    firstParagraph(unknownSpecies).parts.push({
      id: "no-such-species",
      label: "x",
      type: "species",
    });
    for (const copy of [
      withoutFigure,
      extraSection,
      noEnglish,
      unknownSpecies,
    ]) {
      const { body, response } = await edit(article.id, {
        copy,
        expectedVersion: 1,
        summary: "x",
      });
      expect(response.status).toBe(400);
      expect(body.error.code).toBe("invalid_request");
    }
    expect(
      (await edit(article.id, { copy: article.copy, summary: "x" })).response
        .status,
    ).toBe(400);
    expect(
      (
        await edit("no-such-article", {
          copy: article.copy,
          expectedVersion: 1,
          summary: "x",
        })
      ).response.status,
    ).toBe(404);
    expect((await read(article.id)).body.data.version).toBe(1);
  });

  it("refuses a meta title or description outside the length limits", async () => {
    const copy = structuredClone(article.copy);
    copy.en.metaTitle = "t".repeat(61);
    copy.en.metaDescription = "d".repeat(161);
    const { body, response } = await edit(article.id, {
      copy,
      expectedVersion: 1,
      summary: "x",
    });
    expect(response.status).toBe(400);
    expect(body.error.code).toBe("invalid_request");
    expect(JSON.stringify(body.error)).toContain(
      "metaTitle has 61 characters, at most 60 allowed",
    );
    expect(JSON.stringify(body.error)).toContain(
      "metaDescription has 161 characters, 70–160 allowed",
    );
    expect((await read(article.id)).body.data.version).toBe(1);
  });

  it("needs an admin session from an allowed origin and is rate limited", async () => {
    const body = { copy: article.copy, expectedVersion: 1, summary: "x" };
    const session = await adminSessionHeaders(sqlite);
    const cases: Array<[Record<string, string>, number]> = [
      [{ Origin: ADMIN_ORIGIN }, 401],
      [{ Authorization: `Bearer ${TOKEN}`, Origin: ADMIN_ORIGIN }, 401],
      [session, 403],
      [{ ...session, Origin: "https://evil.example" }, 403],
    ];
    for (const [headers, status] of cases) {
      expect((await edit(article.id, body, headers)).response.status).toBe(
        status,
      );
    }
    env.ADMIN_LIMITER = { limit: async () => ({ success: false }) };
    expect((await edit(article.id, body)).response.status).toBe(429);
  });
});
