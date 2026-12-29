import {
  Alert,
  Button,
  Card,
  Col,
  Descriptions,
  Popconfirm,
  Row,
  Space,
  Tabs,
  Typography,
} from "antd";
import { useRef, useState, useTransition } from "react";

import { locales } from "@/i18n/locales";

import { AdminDetailGate } from "./AdminDetail";
import { AdminLink } from "./AdminLink";
import { SessionExpiredError } from "./adminResponse";
import { decideGuideDraft, fetchGuideDraft } from "./guideDrafts";
import { useAdminData } from "./useAdminList";

type Draft = Awaited<ReturnType<typeof fetchGuideDraft>>;

export function GuideDraftDetail({
  id,
  onSessionExpired,
}: {
  id: string;
  onSessionExpired: () => void;
}) {
  const { data, refresh, reload, status } = useAdminData(
    () => fetchGuideDraft(id),
    onSessionExpired,
  );
  return (
    <AdminDetailGate
      back={<AdminLink path="/drafts/guides">← Guide drafts</AdminLink>}
      data={data}
      failure="Could not load this guide draft."
      id={id}
      notFoundTitle="Guide draft not found"
      onReload={reload}
      status={status}
    >
      {(draft) => (
        <GuideReview
          draft={draft}
          onReload={refresh}
          onSessionExpired={onSessionExpired}
        />
      )}
    </AdminDetailGate>
  );
}

function ChangedFields({
  changes,
}: {
  changes: ReturnType<typeof diffFields>;
}) {
  if (changes.length === 0)
    return <Typography.Text type="secondary">No changes</Typography.Text>;
  return (
    <Space orientation="vertical" style={{ width: "100%" }}>
      {changes.map(({ before, field, proposed }) => (
        <Card key={field} size="small" title={field}>
          <Row gutter={[16, 12]}>
            <Col sm={12} xs={24}>
              <Typography.Text strong>Current</Typography.Text>
              <p style={{ overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}>
                {before || "—"}
              </p>
            </Col>
            <Col sm={12} xs={24}>
              <Typography.Text strong>Proposed</Typography.Text>
              <p style={{ overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}>
                {proposed || "—"}
              </p>
            </Col>
          </Row>
        </Card>
      ))}
    </Space>
  );
}

function diffFields(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
) {
  return [...new Set([...Object.keys(before), ...Object.keys(after)])].flatMap(
    (field) => {
      const prior = display(before[field]);
      const next = display(after[field]);
      return prior === next ? [] : [{ before: prior, field, proposed: next }];
    },
  );
}

function display(value: unknown): string {
  if (typeof value === "string") return value;
  return value === undefined ? "" : JSON.stringify(value, null, 2);
}

function GuideReview({
  draft,
  onReload,
  onSessionExpired,
}: {
  draft: Draft;
  onReload: () => void;
  onSessionExpired: () => void;
}) {
  const [pending, startDecision] = useTransition();
  const request = useRef(false);
  const [notice, setNotice] = useState<null | {
    text: string;
    type: "error" | "success" | "warning";
  }>(null);
  const stale =
    draft.state === "pending" && draft.baseVersion !== draft.guideVersion;
  const changes = locales.map((locale) => ({
    changes: diffFields(
      draft.baseArticle.copy[locale],
      draft.proposedArticle.copy[locale],
    ),
    locale,
  }));
  const { copy: _before, ...before } = draft.baseArticle;
  const { copy: _after, ...after } = draft.proposedArticle;
  const metadata = diffFields(before, after);

  function decide(decision: "approved" | "rejected") {
    if (request.current) return;
    request.current = true;
    setNotice(null);
    startDecision(async () => {
      try {
        const result = await decideGuideDraft(draft.id, decision);
        setNotice(
          result.cacheCleared === false
            ? {
                text: "Approved. The public cache refresh will be retried.",
                type: "warning",
              }
            : {
                text:
                  decision === "approved"
                    ? "Guide draft approved."
                    : "Guide draft rejected.",
                type: "success",
              },
        );
        onReload();
      } catch (error) {
        if (error instanceof SessionExpiredError) onSessionExpired();
        else
          setNotice({
            text:
              error instanceof Error
                ? error.message
                : "Could not review the draft",
            type: "error",
          });
      } finally {
        request.current = false;
      }
    });
  }

  return (
    <Space orientation="vertical" size={16} style={{ width: "100%" }}>
      <Typography.Title level={2}>{draft.title}</Typography.Title>
      <Descriptions
        column={{ lg: 3, xs: 1 }}
        items={[
          { children: draft.actor, label: "Proposed by" },
          { children: draft.state, label: "Review status" },
          { children: draft.proposedStatus, label: "Proposed visibility" },
          ...(draft.decidedBy
            ? [{ children: draft.decidedBy, label: "Reviewed by" }]
            : []),
        ]}
      />
      {stale ? (
        <Alert
          title="The guide changed after this draft was submitted. Reject it and submit a fresh draft."
          type="warning"
        />
      ) : null}
      {notice ? <Alert title={notice.text} type={notice.type} /> : null}
      <Tabs
        items={[
          ...changes.map(({ changes, locale }) => ({
            children: <ChangedFields changes={changes} />,
            key: locale,
            label: `${locale.toUpperCase()} (${changes.length})`,
          })),
          {
            children: <ChangedFields changes={metadata} />,
            key: "settings",
            label: `Settings (${metadata.length})`,
          },
        ]}
      />
      {draft.state === "pending" ? (
        <Space wrap>
          <Popconfirm
            disabled={pending || stale}
            okText="Approve"
            onConfirm={() => decide("approved")}
            title={
              draft.proposedStatus === "published"
                ? "Approve and publish this change?"
                : "Approve and hide this guide?"
            }
          >
            <Button disabled={pending || stale} type="primary">
              Approve
            </Button>
          </Popconfirm>
          <Popconfirm
            disabled={pending}
            okText="Reject"
            onConfirm={() => decide("rejected")}
            title="Reject this draft?"
          >
            <Button danger disabled={pending}>
              Reject
            </Button>
          </Popconfirm>
        </Space>
      ) : null}
    </Space>
  );
}
