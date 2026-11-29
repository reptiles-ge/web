import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_TYPE,
  OG_IMAGE_WIDTH,
  speciesOgImageKeys,
} from "@/lib/site";

import type { ApiBindings, CdnBucket, ImagesBinding } from "../env";

import { listDesktopCovers } from "../db/speciesCovers";

export const OG_RENDERS_PER_RUN = 10;
export const OG_MAX_SOURCE_BYTES = 20 * 1024 * 1024;
export const OG_MAX_BYTES = 300_000;
const OG_QUALITIES = [82, 76, 70, 64] as const;
const OG_PREFIX = "og/";
const LIST_LIMIT = 1000;

export type CoverOgResult = {
  failed: string[];
  rendered: string[];
  skipped: string[];
};

type Target = { og: string; source: string; speciesId: string };

export async function renderMissingCoverOgImages(
  env: ApiBindings,
  options: { limit?: number; speciesId?: string } = {},
): Promise<CoverOgResult | null> {
  const bucket = env.CDN_BUCKET;
  const images = env.IMAGES;
  if (!bucket || !images) return null;
  const result: CoverOgResult = { failed: [], rendered: [], skipped: [] };
  const targets = (await listDesktopCovers(env.DB, options.speciesId))
    .map(({ speciesId, src }) => {
      const keys = speciesOgImageKeys(speciesId, src);
      return keys ? { ...keys, speciesId } : null;
    })
    .filter((target): target is Target => target !== null);
  if (targets.length === 0) return result;
  const existing = await ogKeys(
    bucket,
    options.speciesId ? targets[0]!.og : OG_PREFIX,
  );
  const missing = [
    ...new Map(
      targets
        .filter((target) => !existing.has(target.og))
        .map((target) => [target.og, target]),
    ).values(),
  ];
  const limit = options.limit ?? OG_RENDERS_PER_RUN;
  for (const target of missing) {
    if (result.rendered.length + result.failed.length >= limit) break;
    try {
      const bytes = await renderTarget(bucket, images, target);
      if (!bytes) {
        result.skipped.push(target.og);
        continue;
      }
      await bucket.put(target.og, bytes, {
        httpMetadata: { contentType: OG_IMAGE_TYPE },
      });
      result.rendered.push(target.og);
    } catch (error) {
      console.error("Cover OG image failed", {
        error: error instanceof Error ? error.message : error,
        og: target.og,
        speciesId: target.speciesId,
      });
      result.failed.push(target.og);
    }
  }
  return result;
}

async function ogKeys(bucket: CdnBucket, prefix: string) {
  const keys = new Set<string>();
  let cursor: string | undefined;
  do {
    const page = await bucket.list({
      limit: LIST_LIMIT,
      prefix,
      ...(cursor ? { cursor } : {}),
    });
    for (const object of page.objects) keys.add(object.key);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return keys;
}

async function renderTarget(
  bucket: CdnBucket,
  images: ImagesBinding,
  target: Target,
): Promise<null | Uint8Array<ArrayBuffer>> {
  const source = await bucket.get(target.source);
  if (!source || source.size > OG_MAX_SOURCE_BYTES) return null;
  const original = new Uint8Array(await source.arrayBuffer());
  let smallest: null | Uint8Array<ArrayBuffer> = null;
  for (const quality of OG_QUALITIES) {
    const rendered = await (
      await images
        .input(new Response(original).body!)
        .transform({
          background: "#ffffff",
          fit: "cover",
          gravity: "auto",
          height: OG_IMAGE_HEIGHT,
          width: OG_IMAGE_WIDTH,
        })
        .output({ format: OG_IMAGE_TYPE, quality })
    )
      .response()
      .arrayBuffer();
    smallest = new Uint8Array(rendered);
    if (smallest.byteLength <= OG_MAX_BYTES) break;
  }
  return smallest;
}
