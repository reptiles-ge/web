import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

import { Hono } from "hono";

import {
  downloadINaturalistPhoto,
  type INaturalistDownloadResult,
} from "@/lib/inaturalistPhoto";
import { xenoCantoAudioKey } from "@/lib/xenoCanto";

import type { SpeciesRecord } from "../db/speciesRows";
import type { ApiEnv } from "../env";

import { readFieldRecords } from "../db/fieldRecords";
import { upsertOptimizedImageStatement } from "../db/optimizedImages";
import { reservePhotoUploadKey } from "../db/photoUploadKeys";
import { listAdminSpecies } from "../db/species";
import { insertDraft, listPendingDrafts } from "../db/speciesDrafts";
import { readSpeciesRecord, readSpeciesVersion } from "../db/speciesWrite";
import { inBackground } from "../lib/background";
import { NO_STORE } from "../lib/cache";
import { cdnStorage } from "../lib/cdnStorage";
import { renderMissingCoverOgImages } from "../lib/coverOgImages";
import { ApiError, type ApiErrorCode } from "../lib/errors";
import {
  addGalleryPhoto,
  checkPhotoFiles,
  optimizedImage,
  photoCredits,
  storePhoto,
} from "../lib/photoUpload";
import {
  clearCaches,
  ensureSiteRevalidated,
  speciesPagesScope,
  speciesStatusScope,
} from "../lib/revalidateSite";
import { checkMp3, setSpeciesAudio } from "../lib/speciesAudio";
import {
  approveSpeciesDraft,
  pendingSpeciesDraft,
  rejectSpeciesDraft,
  saveSpeciesRecord,
  versionConflict,
} from "../lib/speciesDrafts";
import { assertAiKeepsOwnerFields } from "../lib/speciesOwnerFields";
import {
  assertNoAddedPageTalk,
  assertNoAddedSourceFraming,
} from "../lib/speciesPageTalk";
import {
  removePhoto,
  reorderPhotos,
  setCover,
  setPhotoCoordinates,
  setPhotoCredits,
} from "../lib/speciesPhotos";
import { applySpeciesTexts } from "../lib/speciesTexts";
import { validate } from "../lib/validate";
import { rateLimitAdmin } from "../middleware/rateLimitAdmin";
import { rateLimitUpload } from "../middleware/rateLimitUpload";
import { requireAdmin } from "../middleware/requireAdmin";
import { requireAdminSession } from "../middleware/requireAdminSession";
import { requireSiteOrigin } from "../middleware/requireSiteOrigin";
import { requireToken } from "../middleware/requireToken";
import {
  inaturalistPhotoBody,
  photoCreditBody,
  photoDeleteBody,
  photoReorderBody,
  photoSetCoverBody,
  photoUploadForm,
} from "../schemas/photoUpload";
import { adminSpeciesListQuery } from "../schemas/species";
import { speciesAudioForm } from "../schemas/speciesAudio";
import {
  draftCreateBody,
  draftDecisionBody,
  draftParam,
  photoCoordinatesBody,
  photoCoverBody,
  photoOrderBody,
  photoRemoveBody,
  speciesBulkStatusBody,
  speciesIdParam,
  speciesRecordSchema,
  speciesStatusBody,
  speciesTextsBody,
  speciesWriteBody,
} from "../schemas/speciesRecord";

const MAX_SAVE_ATTEMPTS = 12;

export const adminSpecies = new Hono<ApiEnv>()
  .get(
    "/",
    requireAdmin,
    validate("query", adminSpeciesListQuery),
    async (c) => {
      const { limit, page, ...filters } = c.req.valid("query");
      const result = await listAdminSpecies(c.env.DB, filters, { limit, page });
      c.header("Cache-Control", NO_STORE);
      return c.json(result, 200);
    },
  )
  .get("/:id", requireAdmin, validate("param", speciesIdParam), async (c) => {
    const found = await readSpeciesRecord(c.env.DB, c.req.valid("param").id);
    if (!found) throw new ApiError(404, "not_found", "Species not found");
    c.header("Cache-Control", NO_STORE);
    return c.json({ data: found }, 200);
  })
  .get(
    "/:id/field-records",
    requireAdmin,
    validate("param", speciesIdParam),
    async (c) => {
      const { id } = c.req.valid("param");
      if ((await readSpeciesVersion(c.env.DB, id)) === null) {
        throw new ApiError(404, "not_found", "Species not found");
      }
      const data = await readFieldRecords(c.env.DB, id);
      c.header("Cache-Control", NO_STORE);
      return c.json({ data, id, total: data.length }, 200);
    },
  )
  .post(
    "/status",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("json", speciesBulkStatusBody),
    async (c) => {
      const { species, status } = c.req.valid("json");
      const results = await Promise.all(
        species.map(({ expectedVersion, id }) =>
          setStatus(c, id, expectedVersion, status),
        ),
      );
      const changed = results
        .filter((result) => result.status === "changed")
        .map((result) => result.id);
      const cacheCleared =
        changed.length === 0 ||
        (await clearCaches(c.env, speciesStatusScope(changed)));
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { cacheCleared, results } }, 200);
    },
  )
  .post(
    "/:id/revalidate",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    async (c) => {
      const { id } = c.req.valid("param");
      if ((await readSpeciesVersion(c.env.DB, id)) === null) {
        throw new ApiError(404, "not_found", "Species not found");
      }
      await ensureSiteRevalidated(clearCaches(c.env, speciesPagesScope([id])));
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { id } }, 200);
    },
  )
  .post(
    "/:id/texts",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", speciesTextsBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { expectedVersion, locale, summary, texts } = c.req.valid("json");
      const current = await readSpeciesRecord(c.env.DB, id);
      if (!current) throw new ApiError(404, "not_found", "Species not found");
      if (current.version !== expectedVersion) {
        throw versionConflict(current.version);
      }
      const record = structuredClone(current.record);
      applySpeciesTexts(record, locale, texts);
      const checked = speciesRecordSchema.safeParse(record);
      if (!checked.success) {
        throw new ApiError(
          400,
          "invalid_request",
          "The change breaks a content rule",
          checked.error.issues,
        );
      }
      assertNoAddedPageTalk(current.record, record);
      assertNoAddedSourceFraming(current.record, record);
      const version = await saveSpeciesRecord(
        c.env.DB,
        record,
        expectedVersion,
        {
          actor: c.var.user!.name,
          source: "admin",
          summary,
        },
      );
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { id, locale, version } }, 200);
    },
  )
  .post(
    "/:id/photos",
    requireSiteOrigin,
    rateLimitUpload,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("form", photoUploadForm),
    async (c) => {
      const { id } = c.req.valid("param");
      const { derivatives, georgiaField, original, ...credit } =
        c.req.valid("form");
      const current = await readSpeciesRecord(c.env.DB, id);
      if (!current) throw new ApiError(404, "not_found", "Species not found");
      const storage = cdnStorage(c.env);
      const credits = photoCredits({
        ...credit,
        georgiaField: georgiaField === "1",
      });
      const photo = await checkPhotoFiles(original, derivatives);
      const key = await storePhoto(
        storage,
        photo,
        current.record,
        credit.photographer,
        (candidate) =>
          reservePhotoUploadKey(c.env.DB, candidate, new Date().toISOString()),
      );
      const src = storage.urlFor(key);
      const optimized = optimizedImage(photo, key, storage);
      const { result, version } = await changeWithRetry(
        c,
        id,
        c.var.user!.email,
        "Add gallery photo",
        (record) => addGalleryPhoto(record, src, credits),
        optimized
          ? [
              upsertOptimizedImageStatement(
                c.env.DB,
                optimized,
                new Date().toISOString(),
              ),
            ]
          : [],
        current,
      );
      return c.json(
        { data: { optimized: optimized !== null, photo: result, version } },
        201,
      );
    },
  )
  .post(
    "/:id/photos/inaturalist",
    requireSiteOrigin,
    rateLimitUpload,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", inaturalistPhotoBody),
    async (c) => {
      const { id } = c.req.valid("param");
      if ((await readSpeciesVersion(c.env.DB, id)) === null) {
        throw new ApiError(404, "not_found", "Species not found");
      }
      const result = await downloadINaturalistPhoto(
        c.req.valid("json").photoUrl,
      );
      if (!result.ok) throw iNaturalistFailure(result.reason);
      return c.body(await result.file.arrayBuffer(), 200, {
        "Cache-Control": NO_STORE,
        "Content-Type": result.type,
      });
    },
  )
  .post(
    "/:id/audio",
    requireSiteOrigin,
    rateLimitUpload,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("form", speciesAudioForm),
    async (c) => {
      const { id } = c.req.valid("param");
      const { expectedVersion, file, xenoCantoId, ...credit } =
        c.req.valid("form");
      const [current, bytes] = await Promise.all([
        readCurrent(c, id, expectedVersion),
        checkMp3(file),
      ]);
      const storage = cdnStorage(c.env);
      const key = xenoCantoAudioKey(id, xenoCantoId);
      await storage.put(key, bytes, "audio/mpeg");
      const { result, version } = await change(
        c,
        id,
        c.var.user!.name,
        "Set species sound",
        (record) =>
          setSpeciesAudio(record, {
            ...credit,
            src: storage.urlFor(key),
            url: `https://xeno-canto.org/${xenoCantoId}`,
          }),
        [],
        current,
      );
      return c.json({ data: { ...result, version } }, 201);
    },
  )
  .post(
    "/:id/photos/credit",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", photoCreditBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { credit, expectedVersion, src } = c.req.valid("json");
      const current = await readCurrent(c, id, expectedVersion);
      const credits = photoCredits(credit);
      const { result, version } = await change(
        c,
        id,
        c.var.user!.name,
        "Edit photo credit",
        (record) => setPhotoCredits(record, src, credits),
        [],
        current,
      );
      return c.json({ data: { credit: result ?? {}, version } }, 200);
    },
  )
  .post(
    "/:id/photos/delete",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", photoDeleteBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { expectedVersion, src } = c.req.valid("json");
      const current = await readCurrent(c, id, expectedVersion);
      const { record, result, version } = await change(
        c,
        id,
        c.var.user!.name,
        "Remove gallery photo",
        (draft) => removePhoto(draft, src),
        [],
        current,
      );
      return c.json({ data: { ...result, ...covers(record), version } }, 200);
    },
  )
  .post(
    "/:id/photos/reorder",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", photoReorderBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { expectedVersion, srcs } = c.req.valid("json");
      const current = await readCurrent(c, id, expectedVersion);
      const { version } = await change(
        c,
        id,
        c.var.user!.name,
        "Reorder gallery",
        (record) => reorderPhotos(record, srcs),
        [],
        current,
      );
      return c.json({ data: { version } }, 200);
    },
  )
  .post(
    "/:id/photos/set-cover",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", photoSetCoverBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { expectedVersion, src, target } = c.req.valid("json");
      const current = await readCurrent(c, id, expectedVersion);
      const { record, version } = await change(
        c,
        id,
        c.var.user!.name,
        `Set ${target} cover`,
        (draft) => setCover(draft, target, src),
        [],
        current,
      );
      if (target !== "mobile") {
        inBackground(c, renderMissingCoverOgImages(c.env, { speciesId: id }));
      }
      return c.json({ data: { ...covers(record), version } }, 200);
    },
  )
  .post(
    "/:id/status",
    requireSiteOrigin,
    rateLimitAdmin,
    requireAdminSession,
    validate("param", speciesIdParam),
    validate("json", speciesStatusBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { expectedVersion, status } = c.req.valid("json");
      const { cacheCleared, version } = await changeStatus(
        c,
        id,
        expectedVersion,
        status,
      ).then(async (saved) => ({
        cacheCleared: await clearCaches(c.env, speciesStatusScope([id])),
        version: saved,
      }));
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { cacheCleared, status, version } }, 200);
    },
  )
  .use(requireToken)
  .put(
    "/:id",
    validate("param", speciesIdParam),
    validate("json", speciesWriteBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { actor, expectedVersion, record, source, summary } =
        c.req.valid("json");
      await readForWrite(c, id, record, expectedVersion, source);
      const version = await saveSpeciesRecord(
        c.env.DB,
        record,
        expectedVersion,
        {
          actor,
          source,
          summary,
        },
      );
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { id, version } }, 200);
    },
  )
  .post(
    "/:id/photos/cover",
    validate("param", speciesIdParam),
    validate("json", photoCoverBody),
    async (c) => {
      const { actor, coverSrc, src, target } = c.req.valid("json");
      const { record, version } = await change(
        c,
        c.req.valid("param").id,
        actor,
        `Set ${target} cover`,
        (draft) => setCover(draft, target, src, coverSrc),
      );
      return c.json({ data: { ...covers(record), version } }, 200);
    },
  )
  .post(
    "/:id/photos/order",
    validate("param", speciesIdParam),
    validate("json", photoOrderBody),
    async (c) => {
      const { actor, srcs } = c.req.valid("json");
      const { version } = await change(
        c,
        c.req.valid("param").id,
        actor,
        "Reorder gallery",
        (draft) => reorderPhotos(draft, srcs),
      );
      return c.json({ data: { version } }, 200);
    },
  )
  .post(
    "/:id/photos/remove",
    validate("param", speciesIdParam),
    validate("json", photoRemoveBody),
    async (c) => {
      const { actor, src } = c.req.valid("json");
      const { record, result, version } = await change(
        c,
        c.req.valid("param").id,
        actor,
        "Remove gallery photo",
        (draft) => removePhoto(draft, src),
      );
      return c.json({ data: { ...result, ...covers(record), version } }, 200);
    },
  )
  .post(
    "/:id/photos/coordinates",
    validate("param", speciesIdParam),
    validate("json", photoCoordinatesBody),
    async (c) => {
      const { actor, coordinates, src } = c.req.valid("json");
      const { result, version } = await change(
        c,
        c.req.valid("param").id,
        actor,
        coordinates ? "Set photo coordinates" : "Clear photo coordinates",
        (draft) => setPhotoCoordinates(draft, src, coordinates),
      );
      return c.json({ data: { credit: result ?? {}, version } }, 200);
    },
  )
  .post(
    "/:id/drafts",
    validate("param", speciesIdParam),
    validate("json", draftCreateBody),
    async (c) => {
      const { id } = c.req.valid("param");
      const { actor, baseVersion, record, source, summary } =
        c.req.valid("json");
      const current = await readForWrite(c, id, record, baseVersion, source);
      const draftId = await insertDraft(c.env.DB, {
        actor,
        baseRecord: current.record,
        baseVersion,
        record,
        source,
        summary,
      });
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { draftId } }, 201);
    },
  )
  .get("/:id/drafts", validate("param", speciesIdParam), async (c) => {
    const drafts = await listPendingDrafts(c.env.DB, c.req.valid("param").id);
    c.header("Cache-Control", NO_STORE);
    return c.json({ data: drafts }, 200);
  })
  .post(
    "/:id/drafts/:draftId/approve",
    validate("param", draftParam),
    validate("json", draftDecisionBody),
    async (c) => {
      const { draftId, id } = c.req.valid("param");
      const draft = await pendingSpeciesDraft(c.env.DB, draftId, id);
      const version = await approveSpeciesDraft(
        c.env.DB,
        draft,
        c.req.valid("json").actor,
      );
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { status: "approved" as const, version } }, 200);
    },
  )
  .post(
    "/:id/drafts/:draftId/reject",
    validate("param", draftParam),
    validate("json", draftDecisionBody),
    async (c) => {
      const { draftId, id } = c.req.valid("param");
      await pendingSpeciesDraft(c.env.DB, draftId, id);
      await rejectSpeciesDraft(c.env.DB, draftId, c.req.valid("json").actor);
      c.header("Cache-Control", NO_STORE);
      return c.json({ data: { status: "rejected" as const } }, 200);
    },
  );

type SpeciesStatus = SpeciesRecord["status"];

type StatusResult =
  | { code: ApiErrorCode; id: string; message: string; status: "failed" }
  | { id: string; status: "changed"; version: number };

async function change<T>(
  c: Context<ApiEnv>,
  id: string,
  actor: string,
  summary: string,
  apply: (record: SpeciesRecord) => T,
  alsoRun: Parameters<typeof saveSpeciesRecord>[4] = [],
  read?: Awaited<ReturnType<typeof readSpeciesRecord>>,
) {
  const current = read ?? (await readSpeciesRecord(c.env.DB, id));
  if (!current) throw new ApiError(404, "not_found", "Species not found");
  const record = structuredClone(current.record);
  const result = apply(record);
  const checked = speciesRecordSchema.safeParse(record);
  if (!checked.success) {
    throw new ApiError(
      400,
      "invalid_request",
      "The change breaks a content rule",
      checked.error.issues,
    );
  }
  const version = await saveSpeciesRecord(
    c.env.DB,
    record,
    current.version,
    { actor, source: "admin", summary },
    alsoRun,
  );
  c.header("Cache-Control", NO_STORE);
  return { record, result, version };
}

async function changeStatus(
  c: Context<ApiEnv>,
  id: string,
  expectedVersion: number,
  status: SpeciesStatus,
) {
  const current = await readCurrent(c, id, expectedVersion);
  if (current.record.status === status) {
    throw new ApiError(
      400,
      "invalid_request",
      `The species is already ${status}`,
    );
  }
  const { version } = await change(
    c,
    id,
    c.var.user!.name,
    `Set status ${status}`,
    (record) => {
      record.status = status;
    },
    [],
    current,
  );
  return version;
}

async function changeWithRetry<T>(
  ...[c, id, actor, summary, apply, alsoRun, read]: Parameters<typeof change<T>>
) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await change(
        c,
        id,
        actor,
        summary,
        apply,
        alsoRun,
        attempt === 1 ? read : undefined,
      );
    } catch (error) {
      const conflict =
        error instanceof ApiError && error.code === "version_conflict";
      if (!conflict || attempt >= MAX_SAVE_ATTEMPTS) throw error;
      await new Promise((resolve) =>
        setTimeout(resolve, 20 + Math.random() * 80 * attempt),
      );
    }
  }
}

function covers(record: SpeciesRecord) {
  return {
    image: record.base.image,
    mobileImage: record.base.mobileImage ?? "",
  };
}

async function readCurrent(
  c: Context<ApiEnv>,
  id: string,
  expectedVersion: number,
) {
  const current = await readSpeciesRecord(c.env.DB, id);
  if (!current) throw new ApiError(404, "not_found", "Species not found");
  if (current.version !== expectedVersion) {
    throw versionConflict(current.version);
  }
  return current;
}

async function readForWrite(
  c: Context<ApiEnv>,
  id: string,
  record: SpeciesRecord,
  version: number,
  source: string,
) {
  if (record.base.id !== id) {
    throw new ApiError(
      400,
      "invalid_request",
      "Body id does not match the URL",
    );
  }
  const current = await readSpeciesRecord(c.env.DB, id);
  if (current === null) {
    throw new ApiError(404, "not_found", "Species not found");
  }
  if (current.version !== version) throw versionConflict(current.version);
  assertNoAddedPageTalk(current.record, record);
  assertNoAddedSourceFraming(current.record, record);
  assertAiKeepsOwnerFields(source, current.record, record);
  return current;
}

async function setStatus(
  c: Context<ApiEnv>,
  id: string,
  expectedVersion: number,
  status: SpeciesStatus,
): Promise<StatusResult> {
  try {
    const version = await changeStatus(c, id, expectedVersion, status);
    return { id, status: "changed", version };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { code: error.code, id, message: error.message, status: "failed" };
  }
}

const INATURALIST_FAILURES: Record<
  Extract<INaturalistDownloadResult, { ok: false }>["reason"],
  [ContentfulStatusCode, ApiErrorCode, string]
> = {
  download_failed: [
    502,
    "upstream_failed",
    "Could not download the iNaturalist photo",
  ],
  invalid_url: [
    400,
    "invalid_request",
    "Not an iNaturalist original photo URL",
  ],
  too_large: [
    422,
    "invalid_request",
    "The photo is empty or larger than 12 MB",
  ],
  unreachable: [502, "upstream_failed", "Could not reach iNaturalist"],
  unsupported_format: [
    422,
    "invalid_request",
    "The photo format is not supported",
  ],
};

function iNaturalistFailure(
  reason: Extract<INaturalistDownloadResult, { ok: false }>["reason"],
) {
  return new ApiError(...INATURALIST_FAILURES[reason]);
}
