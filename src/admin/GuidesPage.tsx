import { Button, Space, Tag, Typography } from "antd";

import { guideAudiences } from "@/lib/guideAudiences";

import { AdminLink } from "./AdminLink";
import { AdminListView } from "./AdminListView";
import { ClearCacheButton } from "./ClearCacheButton";
import { audienceLabels, clearGuideCache, fetchAdminGuides } from "./guides";
import { followLink } from "./router";
import { serverPaging, usePagedList } from "./usePagedList";

export function GuidesPage({
  onSessionExpired,
}: {
  onSessionExpired: () => void;
}) {
  const list = usePagedList(fetchAdminGuides, onSessionExpired);

  return (
    <AdminListView<Awaited<ReturnType<typeof fetchAdminGuides>>["data"][number]>
      actions={
        <Space wrap>
          <ClearCacheButton
            description="Refresh public guide pages and listings."
            failure="The guide cache could not be cleared. Try again in a minute."
            label="Clear guide cache"
            onSessionExpired={onSessionExpired}
            run={async () => {
              await clearGuideCache();
              return "Guide cache cleared.";
            }}
            title="Clear the guide cache?"
          />
          <Button
            href="/guides/new"
            onClick={(event) => followLink(event, "/guides/new")}
            type="primary"
          >
            Add guide
          </Button>
        </Space>
      }
      columns={[
        {
          key: "title",
          render: (_, guide) => (
            <Space orientation="vertical" size={0}>
              <AdminLink path={`/guides/${guide.id}`} strong>
                {guide.copy.ka.title}
              </AdminLink>
              <Typography.Text type="secondary">
                {guide.copy.en.title}
              </Typography.Text>
            </Space>
          ),
          title: "Guide",
        },
        { dataIndex: "parentHub", title: "Group" },
        {
          key: "audiences",
          render: (_, guide) =>
            guideAudiences(guide)
              .map((id) => audienceLabels[id])
              .join(", ") || "None",
          title: "Audiences",
        },
        {
          dataIndex: "status",
          render: (status) => (
            <Tag color={status === "published" ? "green" : "gold"}>
              {status}
            </Tag>
          ),
          title: "Status",
        },
        { dataIndex: "updatedAt", title: "Updated" },
      ]}
      noun="guides"
      onQuery={list.setSearch}
      onReload={list.reload}
      paging={serverPaging(list)}
      rowKey="id"
      rows={list.items}
      search={list.search}
      searchPlaceholder="Search by title or ID"
      status={list.status}
      title="Guides"
      total={list.total}
    />
  );
}
