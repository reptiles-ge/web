import type { z } from "zod";

import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/locales";

import { fieldRecordsFixture } from "../../../tests/fixtures/speciesCatalog";
import { app } from "../app";
import { buildOpenApiDocument } from "../lib/openapi";
import { RESPONSE_EXAMPLES } from "../lib/openapiExamples";
import {
  createNewsTestDatabase,
  createTestDatabase,
} from "../testing/sqliteDatabase";
import {
  authorListResponse,
  authorResponse,
  catalogCardResponse,
  catalogFullResponse,
  catalogPhotosResponse,
  catalogQuizResponse,
  catalogSlugsResponse,
  contributorListResponse,
  contributorResponse,
  errorResponse,
  fieldRecordsResponse,
  newsListResponse,
  newsResponse,
  optimizedImageListResponse,
  rangeMapResponse,
  schemaImageCropListResponse,
  speciesListResponse,
  speciesResponse,
} from "./responses";

const env = { DB: createNewsTestDatabase().db };

function expectValid(schema: z.ZodType, value: unknown, label: string) {
  const result = schema.safeParse(value);
  expect(result.success ? [] : result.error.issues.slice(0, 5), label).toEqual(
    [],
  );
}

async function getJson(url: string, locale?: string) {
  const headers: Record<string, string> = locale ? { "X-Locale": locale } : {};
  const response = await app.request(url, { headers }, env);
  return { body: (await response.json()) as unknown, response };
}

describe("documented response schemas", () => {
  it("describe every list, profile and catalog response in every locale", async () => {
    for (const locale of locales) {
      const { body: list } = await getJson("/v1/species", locale);
      expectValid(speciesListResponse, list, `species ${locale}`);
      const { data } = list as { data: Array<{ id: string; slug: string }> };
      expect(data.length).toBeGreaterThan(100);
      for (const { id, slug } of data) {
        const { body } = await getJson(`/v1/species/${slug}`, locale);
        expectValid(speciesResponse, body, `species/${id} ${locale}`);
      }
      const card = await getJson("/v1/catalog", locale);
      expectValid(catalogCardResponse, card.body, `catalog card ${locale}`);
      const full = await getJson("/v1/catalog?view=full", locale);
      expectValid(catalogFullResponse, full.body, `catalog full ${locale}`);
      const photos = await getJson("/v1/catalog?view=photos", locale);
      expectValid(
        catalogPhotosResponse,
        photos.body,
        `catalog photos ${locale}`,
      );
      const quiz = await getJson("/v1/catalog?view=quiz", locale);
      expectValid(catalogQuizResponse, quiz.body, `catalog quiz ${locale}`);
      const slugs = await getJson("/v1/catalog?view=slugs", locale);
      expectValid(catalogSlugsResponse, slugs.body, `catalog slugs ${locale}`);
    }
  });

  it("describe every author list and profile", async () => {
    for (const locale of locales) {
      const { body: list } = await getJson("/v1/authors", locale);
      expectValid(authorListResponse, list, `authors ${locale}`);
      const contributors = await getJson(
        "/v1/authors?contributor=true",
        locale,
      );
      expectValid(
        authorListResponse,
        contributors.body,
        `contributors ${locale}`,
      );
      for (const { id } of (
        contributors.body as { data: Array<{ id: string }> }
      ).data) {
        const { body } = await getJson(`/v1/authors/${id}`, locale);
        expectValid(authorResponse, body, `authors/${id} ${locale}`);
      }
    }
    for (const locale of locales) {
      for (const query of ["", "?limit=2"]) {
        const { body } = await getJson(`/v1/contributors${query}`, locale);
        expectValid(
          contributorListResponse,
          body,
          `contributors${query} ${locale}`,
        );
      }
      const { body: one } = await getJson(
        "/v1/contributors/zauri-khachidze",
        locale,
      );
      expectValid(contributorResponse, one, `contributors/zauri ${locale}`);
    }
    const { body } = await getJson("/v1/authors");
    for (const { id } of (body as { data: Array<{ id: string }> }).data) {
      const profile = await getJson(`/v1/authors/${id}`);
      expectValid(authorResponse, profile.body, `authors/${id}`);
    }
  });

  it("describe the field records of every species that has them", async () => {
    const ids = Object.keys(fieldRecordsFixture());
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      const { body } = await getJson(`/v1/species/${id}/field-records`, "en");
      expectValid(fieldRecordsResponse, body, `field-records ${id}`);
    }
  });

  it("describe the range map of every species in every locale", async () => {
    let maps = 0;
    for (const locale of locales) {
      const { body: list } = await getJson("/v1/species", locale);
      const { data } = list as { data: Array<{ id: string; slug: string }> };
      for (const { id, slug } of data) {
        const { body } = await getJson(`/v1/species/${slug}/range-map`, locale);
        expectValid(rangeMapResponse, body, `range-map ${id} ${locale}`);
        if ((body as { data: unknown }).data) maps += 1;
      }
    }
    expect(maps).toBeGreaterThan(0);
  });

  it("describe every news list and article in every locale", async () => {
    for (const locale of locales) {
      const { body: list } = await getJson("/v1/news", locale);
      expectValid(newsListResponse, list, `news ${locale}`);
      const { data } = list as { data: Array<{ slug: string }> };
      expect(data.length).toBeGreaterThan(20);
      for (const { slug } of data) {
        const { body } = await getJson(`/v1/news/${slug}`, locale);
        expectValid(newsResponse, body, `news/${slug} ${locale}`);
      }
    }
  });

  it("describe the optimized photo list", async () => {
    const { db, sqlite } = createTestDatabase();
    const image = RESPONSE_EXAMPLES.images.data[0]!;
    sqlite
      .prepare(
        "INSERT INTO optimized_images (src, path, width, height, widths, formats, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
      )
      .run(
        image.src,
        image.path,
        image.width,
        image.height,
        JSON.stringify(image.widths),
        JSON.stringify(image.formats),
        "2026-10-24T10:00:00.000Z",
      );
    const response = await app.request("/v1/images", {}, { DB: db });
    const body = (await response.json()) as unknown;
    expectValid(optimizedImageListResponse, body, "images");
    expect(body).toStrictEqual(RESPONSE_EXAMPLES.images);
  });

  it("describe the structured-data crop list", async () => {
    const { db, sqlite } = createTestDatabase();
    const image = RESPONSE_EXAMPLES.imageSchemaCrops.data[0]!;
    for (const crop of image.crops) {
      sqlite
        .prepare(
          "INSERT INTO schema_image_crops (src, ratio, url, width, height, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
        )
        .run(
          image.src,
          crop.ratio,
          crop.url,
          crop.width,
          crop.height,
          "2026-11-14T10:00:00.000Z",
        );
    }
    const response = await app.request(
      "/v1/images/schema-crops",
      {},
      { DB: db },
    );
    const body = (await response.json()) as unknown;
    expectValid(schemaImageCropListResponse, body, "schema crops");
    expect(body).toStrictEqual(RESPONSE_EXAMPLES.imageSchemaCrops);
  });

  it("describe the error responses exactly", async () => {
    const missing = await getJson("/v1/species/no-such-species");
    expect(missing.response.status).toBe(404);
    expect(missing.body).toEqual(RESPONSE_EXAMPLES.error);
    const invalid = await getJson("/v1/species", "xx");
    expect(invalid.response.status).toBe(400);
    expect(invalid.body).toEqual(RESPONSE_EXAMPLES.invalidRequest);
    expectValid(errorResponse, invalid.body, "invalid request");
  });

  it("only show examples that match the schemas", () => {
    expectValid(speciesListResponse, RESPONSE_EXAMPLES.speciesList, "list");
    expectValid(speciesResponse, RESPONSE_EXAMPLES.species, "species");
    expectValid(
      fieldRecordsResponse,
      RESPONSE_EXAMPLES.fieldRecords,
      "field records",
    );
    expectValid(rangeMapResponse, RESPONSE_EXAMPLES.rangeMap, "range map");
    expectValid(catalogCardResponse, RESPONSE_EXAMPLES.catalogCard, "card");
    expectValid(catalogFullResponse, RESPONSE_EXAMPLES.catalogFull, "full");
    expectValid(catalogQuizResponse, RESPONSE_EXAMPLES.catalogQuiz, "quiz");
    expectValid(catalogSlugsResponse, RESPONSE_EXAMPLES.catalogSlugs, "slugs");
    expectValid(
      catalogPhotosResponse,
      RESPONSE_EXAMPLES.catalogPhotos,
      "photos",
    );
    expectValid(newsListResponse, RESPONSE_EXAMPLES.newsList, "news list");
    expectValid(newsResponse, RESPONSE_EXAMPLES.news, "news");
    expectValid(errorResponse, RESPONSE_EXAMPLES.error, "error");
  });

  it("resolve every $ref in the OpenAPI document", () => {
    const document = buildOpenApiDocument();
    const refs = [...JSON.stringify(document).matchAll(/"\$ref":"([^"]+)"/g)];
    expect(refs.length).toBeGreaterThan(0);
    for (const [, ref] of refs) {
      const target = ref!
        .replace(/^#\//, "")
        .split("/")
        .reduce<unknown>(
          (node, key) => (node as Record<string, unknown> | undefined)?.[key],
          document,
        );
      expect(target, ref).toBeDefined();
    }
  });

  it("answers a matching If-None-Match with 304 and the ETag", async () => {
    const first = await app.request(
      "/v1/species",
      { headers: { "X-Locale": "en" } },
      env,
    );
    const tag = first.headers.get("ETag") ?? "";
    const second = await app.request(
      "/v1/species",
      { headers: { "If-None-Match": tag, "X-Locale": "en" } },
      env,
    );
    expect(second.status).toBe(304);
    expect(second.headers.get("ETag")).toBe(tag);
  });
});
