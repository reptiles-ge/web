import { http, HttpResponse } from "msw";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  catalogSpeciesFixture,
  localizedFixture,
} from "../../tests/fixtures/speciesCatalog";
import { reptilesApi } from "../../tests/msw/reptilesApi";
import { recordRequests, server } from "../../tests/msw/server";
import { runWithCacheScope } from "./siteCacheScope";
import { getSpeciesCatalog } from "./speciesCatalogApi";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("getSpeciesCatalog", () => {
  it("loads the card view by default and the full view on request", async () => {
    server.use(reptilesApi);
    const requests = recordRequests();
    const cards = await getSpeciesCatalog("en");
    const full = await getSpeciesCatalog("en", "full");
    requests.stop();
    expect(requests.urls).toEqual([
      "https://api.reptiles.ge/v1/catalog?view=card",
      "https://api.reptiles.ge/v1/catalog?view=full",
    ]);
    expect(cards[0]?.commonName).toBe(
      localizedFixture(catalogSpeciesFixture()[0]!, "en").commonName,
    );
    expect(cards.map((entry) => entry.id)).toEqual(
      catalogSpeciesFixture().map((entry) => entry.id),
    );
    expect(cards[0]).not.toHaveProperty("overview");
    expect(full[0]).toHaveProperty("overview");
    expect(cards[0]).toMatchObject({
      group: expect.any(String) as string,
      lookalikes: expect.any(Array) as unknown[],
      slug: expect.any(String) as string,
    });
  });

  it("fails loudly when the API errors, with no fallback", async () => {
    server.use(
      http.get("https://api.reptiles.ge/v1/catalog", () =>
        HttpResponse.json(
          { error: { code: "internal_error" } },
          { status: 500 },
        ),
      ),
    );
    await expect(getSpeciesCatalog("ka")).rejects.toThrow(
      "Species catalog API answered 500",
    );
  });

  it("sends a species page's scope with the API key and locale, and only there", async () => {
    vi.stubEnv("SITE_API_KEY", "site-key");
    const seen: Array<Record<string, null | string>> = [];
    server.use(
      http.get("https://api.reptiles.ge/v1/catalog", ({ request }) => {
        seen.push({
          key: request.headers.get("X-Api-Key"),
          locale: request.headers.get("x-locale"),
          scope: request.headers.get("X-Site-Cache-Scope"),
        });
        return HttpResponse.json({
          data: [],
          facets: { group: {} },
          stats: {},
          total: 0,
        });
      }),
    );
    await runWithCacheScope(
      new Request("https://reptiles.ge/en/snakes/macrovipera-lebetina"),
      () => getSpeciesCatalog("en"),
    );
    await getSpeciesCatalog("ka");
    expect(seen).toEqual([
      { key: "site-key", locale: "en", scope: "species:macrovipera-lebetina" },
      { key: "site-key", locale: "ka", scope: null },
    ]);
  });
});
