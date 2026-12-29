import { type PageParams, toPage } from "@/lib/pagination";

import type { ApiDatabase } from "./database";

import { type GuideDocument, guideDocumentSchema } from "../schemas/guide";
import { readPage } from "./paging";

type DraftRow = DraftSummaryRow & {
  base_article: string;
  proposed_article: string;
};
type DraftState = "approved" | "pending" | "rejected";

type DraftSummaryRow = {
  actor: string;
  base_version: number;
  created_at: string;
  decided_at: null | string;
  decided_by: null | string;
  guide_id: string;
  guide_version: number;
  id: string;
  proposed_status: GuideStatus;
  state: DraftState;
  title: string;
};

type GuideStatus = "draft" | "published";

const draftColumns = `d.id, d.guide_id, d.base_version, d.actor, d.created_at,
  d.decided_at, d.decided_by, d.proposed_status, d.state, g.version AS guide_version,
  json_extract(d.proposed_article, '$.copy.ka.title') AS title`;

export async function createGuideDraft(
  db: ApiDatabase,
  article: GuideDocument,
  baseVersion: number,
  baseArticle: GuideDocument,
  status: GuideStatus,
  actor: string,
  now: string,
) {
  return db
    .prepare(
      `INSERT INTO guide_drafts
      (id, guide_id, base_version, base_article, proposed_article, proposed_status, actor, created_at)
    SELECT ?, id, version, ?, ?, ?, ?, ? FROM guide_articles
    WHERE id = ? AND pathname = ? AND version = ?
    RETURNING id`,
    )
    .bind(
      crypto.randomUUID(),
      JSON.stringify(baseArticle),
      JSON.stringify(article),
      status,
      actor,
      now,
      article.id,
      article.pathname,
      baseVersion,
    )
    .first<{ id: string }>();
}

export async function decideGuideDraft(
  db: ApiDatabase,
  id: string,
  decision: "approved" | "rejected",
  actor: string,
  now: string,
) {
  return db
    .prepare(
      `UPDATE guide_drafts SET state = ?1, decided_by = ?2, decided_at = ?3
      WHERE id = ?4 AND state = 'pending' AND (
        ?1 = 'rejected' OR EXISTS (
          SELECT 1 FROM guide_articles g
          WHERE g.id = guide_drafts.guide_id AND g.version = guide_drafts.base_version
        )
      )
      RETURNING id`,
    )
    .bind(decision, actor, now, id)
    .first<{ id: string }>();
}

export async function listGuideDrafts(
  db: ApiDatabase,
  state: DraftState,
  page: PageParams,
) {
  const { rows, total } = await readPage<DraftSummaryRow>(
    db,
    {
      from: "FROM guide_drafts d JOIN guide_articles g ON g.id = d.guide_id WHERE d.state = ?",
      order: "d.created_at DESC, d.id",
      select: draftColumns,
    },
    [state],
    page,
  );
  return toPage(rows.map(toSummary), total, page);
}

export async function readGuideDraft(db: ApiDatabase, id: string) {
  const row = await db
    .prepare(
      `SELECT ${draftColumns}, d.base_article, d.proposed_article
    FROM guide_drafts d JOIN guide_articles g ON g.id = d.guide_id WHERE d.id = ?`,
    )
    .bind(id)
    .first<DraftRow>();
  if (!row) return null;
  return {
    ...toSummary(row),
    baseArticle: guideDocumentSchema.parse(JSON.parse(row.base_article)),
    proposedArticle: guideDocumentSchema.parse(
      JSON.parse(row.proposed_article),
    ),
  };
}

function toSummary(row: DraftSummaryRow) {
  return {
    actor: row.actor,
    baseVersion: row.base_version,
    createdAt: row.created_at,
    decidedAt: row.decided_at,
    decidedBy: row.decided_by,
    guideId: row.guide_id,
    guideVersion: row.guide_version,
    id: row.id,
    proposedStatus: row.proposed_status,
    state: row.state,
    title: row.title,
  };
}
