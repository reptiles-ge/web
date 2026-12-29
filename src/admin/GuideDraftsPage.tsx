import { Alert, Button, Segmented, Space, Table, Tag, Typography } from "antd";

import { AdminLink } from "./AdminLink";
import { fetchGuideDrafts, type GuideDraftState } from "./guideDrafts";
import { usePagedList } from "./usePagedList";

const states: GuideDraftState[] = ["pending", "approved", "rejected"];

export function GuideDraftsPage({
  onSessionExpired,
}: {
  onSessionExpired: () => void;
}) {
  const list = usePagedList(fetchGuideDrafts, onSessionExpired, {
    state: states,
  });
  const state = list.query.state ?? "pending";

  return (
    <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
      <AdminLink path="/drafts">Species drafts</AdminLink>
      <Typography.Title level={3}>Guide drafts</Typography.Title>
      <Space wrap>
        <Segmented<GuideDraftState>
          onChange={(value) => list.setFilters({ state: value })}
          options={states}
          value={state}
        />
        <Button onClick={list.reload}>Reload</Button>
      </Space>
      {list.status === "error" ? (
        <Alert title="Could not load guide drafts" type="error" />
      ) : null}
      <Table
        columns={[
          {
            render: (_, item) => (
              <AdminLink path={`/drafts/guide-${item.id}`}>
                {item.title}
              </AdminLink>
            ),
            title: "Guide",
          },
          { dataIndex: "actor", title: "Proposed by" },
          {
            dataIndex: "createdAt",
            render: (value: string) => new Date(value).toLocaleString(),
            title: "Created",
          },
          {
            render: (_, item) => (
              <Tag
                color={
                  item.state === "pending" &&
                  item.guideVersion !== item.baseVersion
                    ? "red"
                    : undefined
                }
              >
                {item.state === "pending" &&
                item.guideVersion !== item.baseVersion
                  ? "Stale"
                  : item.state}
              </Tag>
            ),
            title: "State",
          },
        ]}
        dataSource={list.items}
        loading={list.status === "loading"}
        pagination={{
          current: list.query.page,
          onChange: list.setPage,
          pageSize: list.query.limit,
          showSizeChanger: true,
          total: list.total,
        }}
        rowKey="id"
      />
    </Space>
  );
}
