import type { DatabaseSync } from "node:sqlite";

import { beforeEach, describe, expect, it, vi } from "vitest";

import type { SpeciesRecord } from "../db/speciesRows";
import type { ApiBindings } from "../env";

import { app } from "../app";
import { adminSessionHeaders } from "../testing/adminSession";
import { type ErrorBody, requestJson } from "../testing/request";
import { createSpeciesTestDatabase } from "../testing/sqliteDatabase";

const ADMIN_ORIGIN = "https://admin.reptiles.ge";
const TOKEN = "test-token";
const ID = "testudo-graeca";
const token = { Authorization: `Bearer ${TOKEN}` };

let env: ApiBindings;
let sqlite: DatabaseSync;
let siteFetch: ReturnType<
  typeof vi.fn<(request: Request) => Promise<Response>>
>;

beforeEach(() => {
  siteFetch = vi.fn<(request: Request) => Promise<Response>>(
    async () => new Response(null, { status: 204 }),
  );
  const database = createSpeciesTestDatabase();
  sqlite = database.sqlite;
  env = {
    ALLOWED_ORIGINS: `https://reptiles.ge,${ADMIN_ORIGIN}`,
    API_WRITE_TOKEN: TOKEN,
    DB: database.db,
    REVALIDATE_TOKEN: "site",
    SITE: { fetch: siteFetch },
  };
});

async function decide(
  draftId: number,
  action: "merge" | "reject",
  headers?: Record<string, string>,
) {
  return requestJson<
    ErrorBody & {
      data: {
        cacheClearAt: null | string;
        speciesId: string;
        version: number;
      };
    }
  >(`/v1/admin/drafts/${draftId}/${action}`, env, {
    headers: headers ?? (await signedIn()),
    method: "POST",
  });
}

async function editByHand() {
  const { record, version } = await live();
  record.base.diet = "edited by hand";
  await app.request(
    `/v1/admin/species/${ID}`,
    {
      body: JSON.stringify({
        actor: "nika",
        expectedVersion: version,
        record,
        source: "admin",
        summary: "Hand edit",
      }),
      headers: { ...token, "Content-Type": "application/json" },
      method: "PUT",
    },
    env,
  );
}

async function live() {
  const { body } = await requestJson<{
    data: { record: SpeciesRecord; version: number };
  }>(`/v1/admin/species/${ID}`, env, { headers: token });
  return body.data;
}

async function propose(change: (record: SpeciesRecord) => void) {
  const { record, version } = await live();
  change(record);
  const { body } = await requestJson<{ data: { draftId: number } }>(
    `/v1/admin/species/${ID}/drafts`,
    env,
    {
      body: JSON.stringify({
        actor: "claude",
        baseVersion: version,
        record,
        source: "ai",
        summary: "Rewrite overview",
      }),
      headers: { ...token, "Content-Type": "application/json" },
      method: "POST",
    },
  );
  return body.data.draftId;
}

async function signedIn() {
  return { ...(await adminSessionHeaders(sqlite)), Origin: ADMIN_ORIGIN };
}

describe("GET /v1/admin/drafts", () => {
  it("lists pending drafts newest first with the live version", async () => {
    const first = await propose((record) => {
      record.base.overview = "one";
    });
    const second = await propose((record) => {
      record.base.overview = "two";
    });
    const { body, response } = await requestJson<{
      data: Array<Record<string, unknown>>;
      total: number;
    }>("/v1/admin/drafts", env, { headers: await signedIn() });
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(body.total).toBe(2);
    expect(body.data.map((draft) => draft.id)).toEqual([second, first]);
    expect(body.data[0]).toMatchObject({
      actor: "claude",
      baseVersion: 1,
      decidedAt: null,
      source: "ai",
      speciesId: ID,
      speciesVersion: 1,
      status: "pending",
      summary: "Rewrite overview",
    });
    expect(body.data[0]).not.toHaveProperty("record");
  });

  it("filters by status and refuses an unknown one", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "one";
    });
    await decide(draftId, "reject");
    const headers = await signedIn();
    const pending = await requestJson<{ data: unknown[] }>(
      "/v1/admin/drafts",
      env,
      { headers },
    );
    expect(pending.body.data).toEqual([]);
    const rejected = await requestJson<{
      data: Array<{ decidedBy: string; status: string }>;
    }>("/v1/admin/drafts?status=rejected", env, { headers });
    expect(rejected.body.data).toMatchObject([
      { decidedBy: "Admin", status: "rejected" },
    ]);
    const bad = await requestJson("/v1/admin/drafts?status=merged", env, {
      headers,
    });
    expect(bad.response.status).toBe(400);
  });

  it("pages and searches drafts", async () => {
    const first = await propose((record) => {
      record.base.overview = "one";
    });
    const second = await propose((record) => {
      record.base.overview = "two";
    });
    const headers = await signedIn();
    const page = await requestJson<{
      data: Array<{ id: number }>;
      limit: number;
      page: number;
      pageCount: number;
      total: number;
    }>("/v1/admin/drafts?limit=1&page=2", env, { headers });
    expect(page.body).toMatchObject({
      data: [{ id: first }],
      limit: 1,
      page: 2,
      pageCount: 2,
      total: 2,
    });
    for (const q of [ID, "graeca", "rewrite", "claude"]) {
      const found = await requestJson<{ data: Array<{ id: number }> }>(
        `/v1/admin/drafts?q=${encodeURIComponent(q)}`,
        env,
        { headers },
      );
      expect(found.body.data.map(({ id }) => id)).toEqual([second, first]);
    }
    const none = await requestJson<{ data: unknown[]; total: number }>(
      "/v1/admin/drafts?q=nothing-like-this",
      env,
      { headers },
    );
    expect(none.body).toMatchObject({ data: [], total: 0 });
  });

  it("needs an admin session or the token", async () => {
    expect((await app.request("/v1/admin/drafts", {}, env)).status).toBe(401);
    expect(
      (await app.request("/v1/admin/drafts", { headers: token }, env)).status,
    ).toBe(200);
  });
});

describe("GET /v1/admin/drafts/:draftId", () => {
  it("returns the draft with the live record", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const { body, response } = await requestJson<{
      data: {
        current: { record: SpeciesRecord; version: number };
        draft: { id: number; record: SpeciesRecord };
      };
    }>(`/v1/admin/drafts/${draftId}`, env, { headers: await signedIn() });
    expect(response.status).toBe(200);
    expect(body.data.draft.id).toBe(draftId);
    expect(body.data.draft.record.base.overview).toBe("AI overview");
    expect(body.data.current.version).toBe(1);
    expect(body.data.current.record.base.overview).not.toBe("AI overview");
  });

  it("keeps the record the draft was based on after it is merged", async () => {
    const before = (await live()).record.base.overview;
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    await decide(draftId, "merge");
    const { body } = await requestJson<{
      data: {
        current: { record: SpeciesRecord };
        draft: { baseRecord: SpeciesRecord };
      };
    }>(`/v1/admin/drafts/${draftId}`, env, { headers: await signedIn() });
    expect(body.data.draft.baseRecord.base.overview).toBe(before);
    expect(body.data.current.record.base.overview).toBe("AI overview");
  });

  it("copies the live record into an older draft when it is merged", async () => {
    const before = (await live()).record.base.overview;
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    sqlite.prepare("UPDATE species_drafts SET base_record = NULL").run();
    await decide(draftId, "merge");
    const row = sqlite
      .prepare("SELECT base_record FROM species_drafts WHERE id = ?")
      .get(draftId) as { base_record: string };
    expect((JSON.parse(row.base_record) as SpeciesRecord).base.overview).toBe(
      before,
    );
  });

  it("answers 404 for an unknown draft", async () => {
    const { response } = await requestJson("/v1/admin/drafts/9999", env, {
      headers: await signedIn(),
    });
    expect(response.status).toBe(404);
  });
});

describe("POST /v1/admin/drafts/:draftId/merge", () => {
  it("saves the draft as a new version and schedules one cache clear", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const { body, response } = await decide(draftId, "merge");
    expect(response.status).toBe(200);
    expect(body.data).toEqual({
      cacheClearAt: expect.any(String) as string,
      speciesId: ID,
      status: "approved",
      version: 2,
    });
    expect((await live()).record.base.overview).toBe("AI overview");
    expect(
      sqlite
        .prepare("SELECT actor, source, summary FROM species_revisions")
        .all(),
    ).toEqual([{ actor: "Admin", source: "ai", summary: "Rewrite overview" }]);
    expect(
      sqlite.prepare("SELECT status, decided_by FROM species_drafts").all(),
    ).toEqual([{ decided_by: "Admin", status: "approved" }]);
    expect(siteFetch).not.toHaveBeenCalled();
    expect(
      sqlite.prepare("SELECT COUNT(*) AS n FROM pending_cache_clear").get(),
    ).toEqual({ n: 1 });
  });

  it("merges a draft saved before classification fields with the live values", async () => {
    const before = (await live()).record;
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    sqlite
      .prepare(
        "UPDATE species_drafts SET record = json_remove(record, '$.checklistStatus', '$.class', '$.featured', '$.order')",
      )
      .run();
    const { response } = await decide(draftId, "merge");
    expect(response.status).toBe(200);
    const after = (await live()).record;
    expect(after.base.overview).toBe("AI overview");
    expect({
      checklistStatus: after.checklistStatus,
      class: after.class,
      featured: after.featured,
      order: after.order,
    }).toEqual({
      checklistStatus: before.checklistStatus,
      class: before.class,
      featured: before.featured,
      order: before.order,
    });
  });

  it("reports a merge whose cache clear could not be scheduled without undoing it", async () => {
    sqlite.exec("DROP TABLE pending_cache_clear");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const { body, response } = await decide(draftId, "merge");
    expect(response.status).toBe(200);
    expect(body.data.cacheClearAt).toBeNull();
    expect((await live()).version).toBe(2);
  });

  it("keeps the live field records and range map when merging a draft saved without them", async () => {
    const { record: before } = await live();
    expect(before.fieldRecords.length).toBeGreaterThan(0);
    expect(before.rangeMap).not.toBeNull();
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const stored = sqlite
      .prepare("SELECT record FROM species_drafts WHERE id = ?")
      .get(draftId) as { record: string };
    const legacy = JSON.parse(stored.record) as Partial<SpeciesRecord>;
    delete legacy.fieldRecords;
    delete legacy.rangeMap;
    sqlite
      .prepare("UPDATE species_drafts SET record = ? WHERE id = ?")
      .run(JSON.stringify(legacy), draftId);
    expect((await decide(draftId, "merge")).response.status).toBe(200);
    const { record: after } = await live();
    expect(after.base.overview).toBe("AI overview");
    expect(after.fieldRecords).toStrictEqual(before.fieldRecords);
    expect(after.rangeMap).toStrictEqual(before.rangeMap);
  });

  it("merges field record and range map changes", async () => {
    const draftId = await propose((record) => {
      record.fieldRecords = [
        ...record.fieldRecords.slice(1),
        { evidence: "observation", lat: 41.7, lng: 44.8, locality: "Tbilisi" },
      ];
      record.rangeMap!.confirmedThreshold = 2;
      record.rangeMap!.copy.en.intro = "New intro";
      record.rangeMap!.hidePoints = true;
    });
    const { record: before } = await live();
    expect(before.rangeMap!.hidePoints).toBeUndefined();
    expect((await decide(draftId, "merge")).response.status).toBe(200);
    const { record: after } = await live();
    expect(after.fieldRecords).toHaveLength(before.fieldRecords.length);
    expect(after.fieldRecords.at(-1)).toStrictEqual({
      evidence: "observation",
      lat: 41.7,
      lng: 44.8,
      locality: "Tbilisi",
    });
    expect(after.fieldRecords[0]).toStrictEqual(before.fieldRecords[1]);
    expect(after.rangeMap!.confirmedThreshold).toBe(2);
    expect(after.rangeMap!.copy.en.intro).toBe("New intro");
    expect(after.rangeMap!.hidePoints).toBe(true);
  });

  it("refuses a second merge of the same draft", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    await decide(draftId, "merge");
    const again = await decide(draftId, "merge");
    expect(again.response.status).toBe(400);
    expect(again.body.error.message).toBe("Draft is already approved");
    expect((await live()).version).toBe(2);
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("refuses a stale draft and leaves the live record alone", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    await editByHand();
    const stale = await decide(draftId, "merge");
    expect(stale.response.status).toBe(409);
    expect(stale.body.error.code).toBe("version_conflict");
    const { record, version } = await live();
    expect(version).toBe(2);
    expect(record.base.diet).toBe("edited by hand");
    expect(record.base.overview).not.toBe("AI overview");
    expect(sqlite.prepare("SELECT status FROM species_drafts").all()).toEqual([
      { status: "pending" },
    ]);
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("writes nothing when the draft was decided between the read and the write", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const headers = await signedIn();
    const prepare = env.DB.prepare.bind(env.DB);
    let raced = false;
    vi.spyOn(env.DB, "prepare").mockImplementation((sql: string) => {
      if (!raced && sql.startsWith("INSERT INTO species_revisions")) {
        raced = true;
        sqlite
          .prepare(
            "UPDATE species_drafts SET status = 'rejected', decided_by = 'other', decided_at = '2026-01-01T00:00:00.000Z' WHERE id = ?",
          )
          .run(draftId);
      }
      return prepare(sql);
    });
    const outcome = await decide(draftId, "merge", headers);
    expect(outcome.response.status).toBe(400);
    expect(outcome.body.error.message).toBe("Draft is already rejected");
    vi.mocked(env.DB.prepare).mockRestore();
    const { record, version } = await live();
    expect(version).toBe(1);
    expect(record.base.overview).not.toBe("AI overview");
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("needs a signed-in admin from an allowed origin", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const { Cookie } = await adminSessionHeaders(sqlite);
    expect(
      (await decide(draftId, "merge", { Origin: ADMIN_ORIGIN })).response
        .status,
    ).toBe(401);
    expect(
      (await decide(draftId, "merge", { ...token, Origin: ADMIN_ORIGIN }))
        .response.status,
    ).toBe(401);
    expect(
      (
        await decide(draftId, "merge", {
          Cookie,
          Origin: "https://evil.example",
        })
      ).response.status,
    ).toBe(403);
    expect(
      (
        await decide(draftId, "merge", {
          ...(await adminSessionHeaders(sqlite, "editor")),
          Origin: ADMIN_ORIGIN,
        })
      ).response.status,
    ).toBe(403);
    expect((await live()).version).toBe(1);
  });
});

describe("POST /v1/admin/drafts/merge", () => {
  async function mergeMany(
    draftIds: unknown,
    headers?: Record<string, string>,
  ) {
    return requestJson<
      ErrorBody & {
        data: {
          cacheClearAt: null | string;
          results: Array<Record<string, unknown>>;
        };
      }
    >("/v1/admin/drafts/merge", env, {
      body: JSON.stringify({ draftIds }),
      headers: {
        ...(headers ?? (await signedIn())),
        "Content-Type": "application/json",
      },
      method: "POST",
    });
  }

  it("merges each draft, reports the ones it could not, and schedules one cache clear", async () => {
    const first = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const second = await propose((record) => {
      record.base.diet = "AI diet";
    });
    const { body, response } = await mergeMany([first, second, 9999]);
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(body.data).toEqual({
      cacheClearAt: expect.any(String) as string,
      results: [
        { draftId: first, speciesId: ID, status: "approved", version: 2 },
        {
          code: "version_conflict",
          draftId: second,
          message: expect.any(String) as string,
          status: "failed",
        },
        {
          code: "not_found",
          draftId: 9999,
          message: "Draft not found",
          status: "failed",
        },
      ],
    });
    const { record, version } = await live();
    expect(version).toBe(2);
    expect(record.base.overview).toBe("AI overview");
    expect(record.base.diet).not.toBe("AI diet");
    expect(
      sqlite.prepare("SELECT status, decided_by FROM species_drafts").all(),
    ).toEqual([
      { decided_by: "Admin", status: "approved" },
      { decided_by: null, status: "pending" },
    ]);
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("schedules no cache clear when nothing was merged", async () => {
    const { body } = await mergeMany([9999]);
    expect(body.data.cacheClearAt).toBeNull();
    expect(body.data.results[0]!.status).toBe("failed");
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("reports a cache clear it could not schedule without undoing the merges", async () => {
    sqlite.exec("DROP TABLE pending_cache_clear");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const { body } = await mergeMany([draftId]);
    expect(body.data.cacheClearAt).toBeNull();
    expect((await live()).version).toBe(2);
  });

  it.each([
    ["no ids", []],
    ["a repeated id", [1, 1]],
    ["more than one batch", Array.from({ length: 26 }, (_, i) => i + 1)],
    ["a non-integer id", [1.5]],
  ])("refuses %s", async (_, draftIds) => {
    const { body, response } = await mergeMany(draftIds);
    expect(response.status).toBe(400);
    expect(body.error.code).toBe("invalid_request");
  });

  it("needs an admin session from the admin origin", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    expect(
      (await mergeMany([draftId], { ...token, Origin: ADMIN_ORIGIN })).response
        .status,
    ).toBe(401);
    expect(
      (
        await mergeMany([draftId], {
          ...(await adminSessionHeaders(sqlite)),
          Origin: "https://evil.example",
        })
      ).response.status,
    ).toBe(403);
    expect((await live()).version).toBe(1);
  });
});

describe("POST /v1/admin/drafts/:draftId/reject", () => {
  it("marks the draft rejected and leaves the species alone", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    const { body, response } = await decide(draftId, "reject");
    expect(response.status).toBe(200);
    expect(body.data).toEqual({ status: "rejected" });
    const { record, version } = await live();
    expect(version).toBe(1);
    expect(record.base.overview).not.toBe("AI overview");
    expect(siteFetch).not.toHaveBeenCalled();
    expect((await decide(draftId, "merge")).response.status).toBe(400);
  });

  it("rejects a stale draft", async () => {
    const draftId = await propose((record) => {
      record.base.overview = "AI overview";
    });
    await editByHand();
    expect((await decide(draftId, "reject")).response.status).toBe(200);
    expect((await live()).record.base.diet).toBe("edited by hand");
  });

  it("answers 404 for an unknown draft", async () => {
    expect((await decide(9999, "reject")).response.status).toBe(404);
  });
});
