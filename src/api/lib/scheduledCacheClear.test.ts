import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ApiBindings } from "../env";

import { readCacheGeneration } from "../db/cacheGeneration";
import {
  readPendingCacheClear,
  recordPendingCacheClear,
} from "../db/pendingCacheClear";
import { createSpeciesTestDatabase } from "../testing/sqliteDatabase";
import { clearCaches } from "./revalidateSite";
import {
  CACHE_CLEAR_MAX_WAIT_MS,
  CACHE_CLEAR_QUIET_MS,
  readCacheClearDueAt,
  runDueCacheClear,
  scheduleCacheClear,
} from "./scheduledCacheClear";

const T0 = Date.UTC(2026, 10, 29, 10, 0, 0);
const MINUTE = 60_000;

let env: ApiBindings;
let siteFetch: ReturnType<
  typeof vi.fn<(request: Request) => Promise<Response>>
>;

beforeEach(() => {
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

describe("scheduleCacheClear", () => {
  it("clears nothing at once and answers when the clear is due", async () => {
    expect(await scheduleCacheClear(env, T0)).toBe(
      new Date(T0 + CACHE_CLEAR_QUIET_MS).toISOString(),
    );
    expect(siteFetch).not.toHaveBeenCalled();
    expect(await readCacheGeneration(env.DB)).toBe(0);
  });

  it("moves the clear back with every change, up to the longest wait", async () => {
    await scheduleCacheClear(env, T0);
    expect(await scheduleCacheClear(env, T0 + 10 * MINUTE)).toBe(
      new Date(T0 + 10 * MINUTE + CACHE_CLEAR_QUIET_MS).toISOString(),
    );
    expect(await scheduleCacheClear(env, T0 + 55 * MINUTE)).toBe(
      new Date(T0 + CACHE_CLEAR_MAX_WAIT_MS).toISOString(),
    );
    expect(await readPendingCacheClear(env.DB)).toEqual({
      firstRequestedAt: T0,
      lastRequestedAt: T0 + 55 * MINUTE,
    });
  });

  it("answers null when D1 refuses the write", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const failing = {
      ...env,
      DB: {
        batch: async () => [],
        prepare: () => {
          throw new Error("D1 unavailable");
        },
      },
    } as ApiBindings;
    expect(await scheduleCacheClear(failing, T0)).toBeNull();
  });
});

describe("runDueCacheClear", () => {
  it("does nothing when no clear is pending", async () => {
    expect(await runDueCacheClear(env, T0)).toBe("idle");
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("waits until the quiet period has passed", async () => {
    await scheduleCacheClear(env, T0);
    expect(await runDueCacheClear(env, T0 + CACHE_CLEAR_QUIET_MS - 1)).toBe(
      "waiting",
    );
    expect(siteFetch).not.toHaveBeenCalled();
  });

  it("clears both caches once when due and forgets the pending clear", async () => {
    await scheduleCacheClear(env, T0);
    await scheduleCacheClear(env, T0 + MINUTE);
    expect(
      await runDueCacheClear(env, T0 + MINUTE + CACHE_CLEAR_QUIET_MS),
    ).toBe("cleared");
    expect(siteFetch).toHaveBeenCalledOnce();
    const [request] = siteFetch.mock.calls[0]!;
    expect(JSON.parse(await request.clone().text())).toEqual({
      tags: ["species", "authors", "guides", "news"],
    });
    expect(await readCacheGeneration(env.DB)).toBe(1);
    expect(await readPendingCacheClear(env.DB)).toBeNull();
    expect(await readCacheClearDueAt(env)).toBeNull();
  });

  it("keeps the pending clear when the site refuses the purge", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    siteFetch.mockResolvedValue(new Response(null, { status: 503 }));
    await scheduleCacheClear(env, T0);
    expect(await runDueCacheClear(env, T0 + CACHE_CLEAR_QUIET_MS)).toBe(
      "failed",
    );
    expect(await readPendingCacheClear(env.DB)).not.toBeNull();
  });
});

describe("clearCaches", () => {
  it("drops a pending clear that a full clear has already covered", async () => {
    await recordPendingCacheClear(env.DB, Date.now() - MINUTE);
    expect(await clearCaches(env)).toBe(true);
    expect(await readPendingCacheClear(env.DB)).toBeNull();
  });

  it("keeps a change that came in after the clear started", async () => {
    const later = Date.now() + 10 * MINUTE;
    await recordPendingCacheClear(env.DB, Date.now() - MINUTE);
    await recordPendingCacheClear(env.DB, later);
    expect(await clearCaches(env)).toBe(true);
    const pending = await readPendingCacheClear(env.DB);
    expect(pending?.lastRequestedAt).toBe(later);
    expect(pending!.firstRequestedAt).toBeGreaterThan(Date.now() - MINUTE);
  });
});
