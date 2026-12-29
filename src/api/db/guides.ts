import { type PageParams, toPage } from "@/lib/pagination";

import type { GuideDocument } from "../schemas/guide";
import type { ApiDatabase } from "./database";

import { guideMetadataSchema } from "../schemas/guide";
import { readPage } from "./paging";
import { containsPattern } from "./search";

type GuideRow = {
  copy_en: string;
  copy_ka: string;
  copy_ru: string;
  copy_tr: string;
  metadata: string;
  published_at: null | string;
  status: Status;
  updated_at: string;
  version: number;
};
type Status = "draft" | "published";
type SummaryRow = GuideRow & {
  en_description: string;
  en_meta_title: string;
  en_title: string;
  ka_description: string;
  ka_meta_title: string;
  ka_title: string;
  ru_description: string;
  ru_meta_title: string;
  ru_title: string;
  tr_description: string;
  tr_meta_title: string;
  tr_title: string;
};

const summaryColumns = `metadata, status, published_at, updated_at, version,
  json_extract(copy_en, '$.description') AS en_description,
  json_extract(copy_en, '$.metaTitle') AS en_meta_title,
  json_extract(copy_en, '$.title') AS en_title,
  json_extract(copy_ka, '$.description') AS ka_description,
  json_extract(copy_ka, '$.metaTitle') AS ka_meta_title,
  json_extract(copy_ka, '$.title') AS ka_title,
  json_extract(copy_ru, '$.description') AS ru_description,
  json_extract(copy_ru, '$.metaTitle') AS ru_meta_title,
  json_extract(copy_ru, '$.title') AS ru_title,
  json_extract(copy_tr, '$.description') AS tr_description,
  json_extract(copy_tr, '$.metaTitle') AS tr_meta_title,
  json_extract(copy_tr, '$.title') AS tr_title`;

export async function listAdminGuides(
  db: ApiDatabase,
  page: PageParams,
  q?: string,
) {
  const { rows, total } = await list(db, page, false, q);
  return toPage(
    rows.map((row) => ({
      ...summary(row),
      status: row.status,
      version: row.version,
    })),
    total,
    page,
  );
}

export async function listPublishedGuides(db: ApiDatabase, page: PageParams) {
  const { rows, total } = await list(db, page, true);
  return toPage(rows.map(summary), total, page);
}

export async function readGuide(
  db: ApiDatabase,
  id: string,
  published: boolean,
) {
  const row = await db
    .prepare(
      `SELECT metadata, copy_ka, copy_en, copy_ru, copy_tr, status,
         published_at, updated_at, version
         FROM guide_articles WHERE id = ? AND (? = 0 OR status = 'published')`,
    )
    .bind(id, Number(published))
    .first<GuideRow>();
  if (!row) return null;

  return {
    article: {
      ...guideMetadataSchema.parse(JSON.parse(row.metadata)),
      copy: {
        en: JSON.parse(row.copy_en) as GuideDocument["copy"]["en"],
        ka: JSON.parse(row.copy_ka) as GuideDocument["copy"]["ka"],
        ru: JSON.parse(row.copy_ru) as GuideDocument["copy"]["ru"],
        tr: JSON.parse(row.copy_tr) as GuideDocument["copy"]["tr"],
      },
    },
    publishedAt: row.published_at,
    status: row.status,
    updatedAt: row.updated_at,
    version: row.version,
  };
}

export async function saveGuide(
  db: ApiDatabase,
  article: GuideDocument,
  status: Status,
  expectedVersion: number,
  now: string,
) {
  const { copy, ...metadata } = article;
  const publishedAt = status === "published" ? now : null;
  const bound = [
    JSON.stringify(metadata),
    JSON.stringify(copy.ka),
    JSON.stringify(copy.en),
    JSON.stringify(copy.ru),
    JSON.stringify(copy.tr),
    status,
    publishedAt,
    now,
  ];
  const result =
    expectedVersion === 0
      ? await db
          .prepare(
            `INSERT INTO guide_articles
        (metadata, copy_ka, copy_en, copy_ru, copy_tr, status, published_at, updated_at, id, pathname, version)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1) ON CONFLICT DO NOTHING RETURNING version`,
          )
          .bind(...bound, article.id, article.pathname)
          .first<{ version: number }>()
      : await db
          .prepare(
            `UPDATE guide_articles SET metadata = ?, copy_ka = ?, copy_en = ?, copy_ru = ?, copy_tr = ?,
        status = ?, published_at = COALESCE(published_at, ?), updated_at = ?, version = version + 1
        WHERE id = ? AND pathname = ? AND version = ? RETURNING version`,
          )
          .bind(...bound, article.id, article.pathname, expectedVersion)
          .first<{ version: number }>();
  return result !== null;
}

async function list(
  db: ApiDatabase,
  page: PageParams,
  published: boolean,
  q?: string,
) {
  return readPage<SummaryRow>(
    db,
    {
      from: published
        ? "FROM guide_articles WHERE status = 'published'"
        : "FROM guide_articles WHERE (?1 IS NULL OR id LIKE ?1 ESCAPE '\\' OR json_extract(copy_ka, '$.title') LIKE ?1 ESCAPE '\\' OR json_extract(copy_en, '$.title') LIKE ?1 ESCAPE '\\')",
      order: "published_at DESC, id",
      select: summaryColumns,
    },
    published ? [] : [q ? containsPattern(q) : null],
    page,
  );
}

function summary(row: SummaryRow) {
  const {
    images: _images,
    sources: _sources,
    ...metadata
  } = guideMetadataSchema.parse(JSON.parse(row.metadata));
  return {
    ...metadata,
    copy: {
      en: {
        description: row.en_description,
        metaTitle: row.en_meta_title,
        title: row.en_title,
      },
      ka: {
        description: row.ka_description,
        metaTitle: row.ka_meta_title,
        title: row.ka_title,
      },
      ru: {
        description: row.ru_description,
        metaTitle: row.ru_meta_title,
        title: row.ru_title,
      },
      tr: {
        description: row.tr_description,
        metaTitle: row.tr_meta_title,
        title: row.tr_title,
      },
    },
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
  };
}
