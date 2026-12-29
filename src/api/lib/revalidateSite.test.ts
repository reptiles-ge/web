import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ApiBindings } from "../env";

import { readCacheGeneration } from "../db/cacheGeneration";
import { createSpeciesTestDatabase } from "../testing/sqliteDatabase";
import {
  clearCaches,
  CONTENT_SCOPE,
  ensureSiteRevalidated,
  SPECIES_LIST_SCOPE,
  speciesPagesScope,
  speciesStatusScope,
} from "./revalidateSite";

let env: ApiBindings;
let siteFetch: ReturnType<
  typeof vi.fn<(request: Request) => Promise<Response>>
>;

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  siteFetch = vi.fn(async () => new Response(null, { status: 200 }));
  env = {
    DB: createSpeciesTestDatabase().db,
    REVALIDATE_TOKEN: "site-secret",
    SITE: { fetch: siteFetch },
  };
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("clearCaches", () => {
  it("empties the API cache, then asks the site to empty its whole cache", async () => {
    expect(await clearCaches(env)).toBe(true);
    expect(await readCacheGeneration(env.DB)).toBe(1);
    expect(siteFetch).toHaveBeenCalledTimes(1);
    const [request] = siteFetch.mock.calls[0]!;
    expect(request.url).toBe("https://reptiles.ge/api/revalidate");
    expect(request.method).toBe("POST");
    expect(request.headers.get("Authorization")).toBe("Bearer site-secret");
    expect(await request.text()).toBe("");
  });

  it("sends the tags of a scoped clear once each, as JSON", async () => {
    expect(
      await clearCaches(env, [
        ...speciesStatusScope(["bubo-bubo", "bubo-bubo"]),
        "species",
      ]),
    ).toBe(true);
    expect(await readCacheGeneration(env.DB)).toBe(1);
    const [request] = siteFetch.mock.calls[0]!;
    expect(request.headers.get("Content-Type")).toBe("application/json");
    expect(JSON.parse(await request.text())).toEqual({
      tags: ["species", "species:bubo-bubo"],
    });
  });

  it("names the scopes the routes clear", () => {
    expect(SPECIES_LIST_SCOPE).toEqual(["species"]);
    expect(CONTENT_SCOPE).toEqual(["species", "authors", "guides", "news"]);
    expect(speciesPagesScope(["a", "b-c"])).toEqual([
      "species:a",
      "species:b-c",
    ]);
  });

  it("clears nothing on the site for an empty scope", async () => {
    expect(await clearCaches(env, [])).toBe(true);
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("waits CACHE_GENERATION_TTL_MS before clearing the site", async () => {
    vi.useFakeTimers();
    try {
      const pending = clearCaches({ ...env, CACHE_GENERATION_TTL_MS: "5000" });
      await vi.advanceTimersByTimeAsync(4999);
      expect(siteFetch).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(1);
      expect(await pending).toBe(true);
      expect(siteFetch).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("fails when the API purge fails, and still clears the site", async () => {
    env = {
      ...env,
      DB: {
        batch: async () => [],
        prepare: () => {
          throw new Error("D1 unavailable");
        },
      },
    };
    expect(await clearCaches(env)).toBe(false);
    expect(siteFetch).toHaveBeenCalledTimes(1);
  });

  it("fails when the site refuses the clear, is down or is not configured", async () => {
    siteFetch.mockResolvedValue(new Response(null, { status: 503 }));
    expect(await clearCaches(env)).toBe(false);
    siteFetch.mockRejectedValue(new Error("down"));
    expect(await clearCaches(env)).toBe(false);
    expect(await clearCaches({ ...env, REVALIDATE_TOKEN: undefined })).toBe(
      false,
    );
  });
});

describe("ensureSiteRevalidated", () => {
  it("turns a failed clear into a 502", async () => {
    await expect(
      ensureSiteRevalidated(Promise.resolve(false)),
    ).rejects.toMatchObject({ code: "site_unavailable", status: 502 });
    await expect(
      ensureSiteRevalidated(Promise.resolve(true)),
    ).resolves.toBeUndefined();
  });
});
