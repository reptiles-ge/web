import { afterEach, describe, expect, it, vi } from "vitest";

import type { ApiBindings } from "../env";

import { listDesktopCovers } from "../db/speciesCovers";
import { fakeImages } from "../testing/fakeImages";
import { memoryBucket } from "../testing/memoryBucket";
import { createSpeciesTestDatabase } from "../testing/sqliteDatabase";
import { OG_MAX_BYTES, renderMissingCoverOgImages } from "./coverOgImages";

const ID = "vipera-dinniki";
const SOURCE = "vipera-dinniki-brecht-2.jpg";
const OG = "og/vipera-dinniki-brecht-2.jpg";

function setup(keys: string[], images = fakeImages()) {
  const bucket = memoryBucket(keys);
  const env: ApiBindings = {
    CDN_BUCKET: bucket,
    DB: createSpeciesTestDatabase().db,
    IMAGES: images,
  };
  return { bucket, env, images };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("renderMissingCoverOgImages", () => {
  it("does nothing without the bucket or the Images binding", async () => {
    const { env } = setup([SOURCE]);
    expect(
      await renderMissingCoverOgImages({ ...env, IMAGES: undefined }),
    ).toBeNull();
    expect(
      await renderMissingCoverOgImages({ ...env, CDN_BUCKET: undefined }),
    ).toBeNull();
  });

  it("renders a 1200×630 JPEG of a species' desktop cover into og/", async () => {
    const { bucket, env, images } = setup([SOURCE]);
    const result = await renderMissingCoverOgImages(env, { speciesId: ID });
    expect(result).toEqual({ failed: [], rendered: [OG], skipped: [] });
    expect(bucket.puts()).toEqual([{ contentType: "image/jpeg", key: OG }]);
    expect(images.calls()).toEqual([
      {
        quality: 82,
        transform: {
          background: "#ffffff",
          fit: "cover",
          gravity: "auto",
          height: 630,
          width: 1200,
        },
      },
    ]);
  });

  it("leaves an existing OG image alone", async () => {
    const { bucket, env, images } = setup([SOURCE, OG]);
    const result = await renderMissingCoverOgImages(env, { speciesId: ID });
    expect(result).toEqual({ failed: [], rendered: [], skipped: [] });
    expect(bucket.puts()).toEqual([]);
    expect(images.calls()).toEqual([]);
  });

  it("lowers the quality until the image fits the byte budget", async () => {
    const { bucket, env, images } = setup(
      [SOURCE],
      fakeImages((quality) => (quality > 70 ? OG_MAX_BYTES + 1 : 1000)),
    );
    await renderMissingCoverOgImages(env, { speciesId: ID });
    expect(images.calls().map((call) => call.quality)).toEqual([82, 76, 70]);
    expect(bucket.contents(OG)?.[0]).toBe(70);
  });

  it("skips covers whose original is not in the bucket without spending the limit", async () => {
    const db = createSpeciesTestDatabase().db;
    const covers = await listDesktopCovers(db);
    const present = covers
      .slice(-3)
      .map((cover) => cover.src.replace("https://cdn.reptiles.ge/", ""));
    const { bucket, env } = setup(present);
    const result = await renderMissingCoverOgImages(env, { limit: 2 });
    expect(result!.rendered).toHaveLength(2);
    expect(result!.skipped.length).toBeGreaterThan(0);
    expect(bucket.puts()).toHaveLength(2);
  });

  it("logs a failed render and carries on", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const images = fakeImages();
    images.fail(new Error("9432"));
    const { bucket, env } = setup([SOURCE], images);
    const result = await renderMissingCoverOgImages(env, { speciesId: ID });
    expect(result).toEqual({ failed: [OG], rendered: [], skipped: [] });
    expect(bucket.puts()).toEqual([]);
    expect(error).toHaveBeenCalledWith("Cover OG image failed", {
      error: "9432",
      og: OG,
      speciesId: ID,
    });
  });

  it("answers an empty result for an unknown species", async () => {
    const { env } = setup([SOURCE]);
    expect(
      await renderMissingCoverOgImages(env, { speciesId: "unknown" }),
    ).toEqual({ failed: [], rendered: [], skipped: [] });
  });
});
