import { afterEach, describe, expect, it, vi } from "vitest";

import {
  purgeSiteCache,
  purgeSiteCacheTags,
} from "@/lib/responseStoreDataCache";

import { POST } from "./route";

vi.mock("@/lib/responseStoreDataCache", () => ({
  purgeSiteCache: vi.fn(async () => true),
  purgeSiteCacheTags: vi.fn(async () => true),
}));

function request(token?: string, body?: string) {
  return new Request("https://reptiles.ge/api/revalidate", {
    ...(body === undefined ? {} : { body }),
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    method: "POST",
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("POST /api/revalidate", () => {
  it("purges the whole site cache with the shared token", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    const response = await POST(request("secret"));
    expect(response.status).toBe(200);
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
    expect(await response.json()).toEqual({ revalidated: true });
    expect(purgeSiteCache).toHaveBeenCalledTimes(1);
  });

  it("rejects a missing or wrong token, and a missing secret", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    expect((await POST(request())).status).toBe(401);
    expect((await POST(request("nope"))).status).toBe(401);
    vi.stubEnv("REVALIDATE_TOKEN", "");
    expect((await POST(request(""))).status).toBe(401);
    expect(purgeSiteCache).not.toHaveBeenCalled();
  });

  it("answers 503 when Cloudflare refuses the purge or the store fails", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(purgeSiteCache).mockResolvedValueOnce(false);
    expect((await POST(request("secret"))).status).toBe(503);
    vi.mocked(purgeSiteCache).mockRejectedValueOnce(new Error("down"));
    expect((await POST(request("secret"))).status).toBe(503);
    expect(log).toHaveBeenCalledWith(
      "Site cache purge failed",
      expect.any(Error),
    );
    log.mockRestore();
  });

  it("purges only the tags it is given", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    const tags = ["species", "species:bubo-bubo", "authors", "news"];
    const response = await POST(request("secret", JSON.stringify({ tags })));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ revalidated: true, tags });
    expect(purgeSiteCacheTags).toHaveBeenCalledExactlyOnceWith(tags);
    expect(purgeSiteCache).not.toHaveBeenCalled();
  });

  it("refuses tags it does not know and a body that is not JSON", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    for (const body of [
      "not json",
      JSON.stringify({}),
      JSON.stringify({ tags: [] }),
      JSON.stringify({ tags: ["layout"] }),
      JSON.stringify({ tags: ["species:Bubo_bubo"] }),
      JSON.stringify({ extra: true, tags: ["species"] }),
      JSON.stringify({ tags: Array.from({ length: 51 }, () => "news") }),
    ]) {
      const response = await POST(request("secret", body));
      expect(response.status, body).toBe(400);
    }
    expect(purgeSiteCacheTags).not.toHaveBeenCalled();
    expect(purgeSiteCache).not.toHaveBeenCalled();
  });

  it("checks the token before it reads the tags", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    const response = await POST(request("nope", "not json"));
    expect(response.status).toBe(401);
  });

  it("answers 503 when Cloudflare refuses a tag purge", async () => {
    vi.stubEnv("REVALIDATE_TOKEN", "secret");
    vi.mocked(purgeSiteCacheTags).mockResolvedValueOnce(false);
    const response = await POST(
      request("secret", JSON.stringify({ tags: ["species"] })),
    );
    expect(response.status).toBe(503);
  });
});
