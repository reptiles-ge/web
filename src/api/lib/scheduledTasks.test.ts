import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ApiBindings } from "../env";

import { readPendingCacheClear } from "../db/pendingCacheClear";
import { fakeImages } from "../testing/fakeImages";
import { memoryBucket } from "../testing/memoryBucket";
import { createSpeciesTestDatabase } from "../testing/sqliteDatabase";
import {
  CACHE_CLEAR_QUIET_MS,
  scheduleCacheClear,
} from "./scheduledCacheClear";
import { DAILY_CLEANUP_CRON, runScheduledTask } from "./scheduledTasks";

const T0 = Date.UTC(2026, 10, 29, 0, 5, 0);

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

describe("runScheduledTask", () => {
  it("runs only the daily cleanup on the daily cron", async () => {
    await scheduleCacheClear(env, T0 - CACHE_CLEAR_QUIET_MS);
    await runScheduledTask(env, DAILY_CLEANUP_CRON, T0);
    expect(siteFetch).not.toHaveBeenCalled();
    expect(await readPendingCacheClear(env.DB)).not.toBeNull();
  });

  it("runs a due cache clear on the five-minute cron", async () => {
    await scheduleCacheClear(env, T0 - CACHE_CLEAR_QUIET_MS);
    await runScheduledTask(env, "*/5 * * * *", T0);
    expect(siteFetch).toHaveBeenCalledOnce();
    expect(await readPendingCacheClear(env.DB)).toBeNull();
  });

  it("renders missing cover OG images on the five-minute cron only", async () => {
    const bucket = memoryBucket(["vipera-dinniki-brecht-2.jpg"]);
    env = { ...env, CDN_BUCKET: bucket, IMAGES: fakeImages() };
    await runScheduledTask(env, DAILY_CLEANUP_CRON, T0);
    expect(bucket.puts()).toEqual([]);
    await runScheduledTask(env, "*/5 * * * *", T0);
    expect(bucket.puts()).toEqual([
      { contentType: "image/jpeg", key: "og/vipera-dinniki-brecht-2.jpg" },
    ]);
  });

  it("logs a failed cover OG run and still finishes", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const bucket = memoryBucket();
    bucket.failList(new Error("R2 down"));
    env = { ...env, CDN_BUCKET: bucket, IMAGES: fakeImages() };
    await runScheduledTask(env, "*/5 * * * *", T0);
    expect(error).toHaveBeenCalledWith("The cover OG image run failed", {
      error: "R2 down",
    });
  });

  it("logs a cache clear the site refused", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    siteFetch.mockResolvedValue(new Response(null, { status: 503 }));
    await scheduleCacheClear(env, T0 - CACHE_CLEAR_QUIET_MS);
    await runScheduledTask(env, "*/5 * * * *", T0);
    expect(error).toHaveBeenCalledWith("The scheduled cache clear failed");
  });
});
