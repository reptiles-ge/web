import type { ColumnsType } from "antd/es/table";

import { Alert, Space, Tag, Typography } from "antd";
import { useEffect, useMemo, useState } from "react";

import { AdminListView } from "./AdminListView";
import { formatClearTime } from "./cacheClearTime";
import { ClearCacheButton } from "./ClearCacheButton";
import {
  clearPageGroupCache,
  fetchPageGroups,
  fetchPendingCacheClear,
  type PageGroup,
} from "./site";
import { includesQuery, useAdminList } from "./useAdminList";

const WHOLE_SITE = "site";

export function CachePage({
  onSessionExpired,
}: {
  onSessionExpired: () => void;
}) {
  const {
    items: groups,
    reload,
    status,
  } = useAdminList(fetchPageGroups, onSessionExpired);
  const [query, setQuery] = useState("");
  const [dueAt, setDueAt] = useState<null | string>(null);
  useEffect(() => {
    fetchPendingCacheClear()
      .then(setDueAt)
      .catch(() => setDueAt(null));
  }, [status]);
  const visible = useMemo(
    () =>
      groups.filter((group) =>
        includesQuery([group.id, group.label, group.description], query),
      ),
    [groups, query],
  );

  const columns: ColumnsType<PageGroup> = [
    {
      key: "group",
      render: (_, group) => (
        <Space orientation="vertical" size={0}>
          <Typography.Text strong>{group.label}</Typography.Text>
          <Typography.Text type="secondary">
            {group.description}
          </Typography.Text>
        </Space>
      ),
      title: "Pages",
    },
    {
      dataIndex: "routes",
      key: "routes",
      render: (routes: PageGroup["routes"]) => (
        <Space size={4} wrap>
          {routes.map((route) => (
            <Tag key={route.path}>
              {route.path}
              {route.type === "layout" ? " (all pages under it)" : ""}
            </Tag>
          ))}
        </Space>
      ),
      title: "Routes",
    },
    {
      fixed: "right",
      key: "actions",
      render: (_, group) => (
        <ClearCacheButton
          danger={group.id === WHOLE_SITE}
          description={
            group.id === WHOLE_SITE
              ? "Every page on reptiles.ge renders fresh on its next visit, in every language. The first visits after this are slow until the cache fills again."
              : `${group.description} Every button on this page clears the whole site cache, species profile pages included, in every language.`
          }
          failure="The cache could not be cleared. Try again in a minute."
          label="Clear cache"
          onSessionExpired={onSessionExpired}
          run={async () => {
            await clearPageGroupCache(group.id);
            return `Cache cleared: ${group.label}.`;
          }}
          size="small"
          title={`Clear the cache of ${group.label}?`}
        />
      ),
      title: "Actions",
      width: 140,
    },
  ];

  return (
    <AdminListView<PageGroup>
      columns={columns}
      noun="page groups"
      onQuery={setQuery}
      onReload={reload}
      rowKey="id"
      rows={visible}
      searchPlaceholder="Page or section"
      status={status}
      summary={
        dueAt ? (
          <Alert
            message={`Recent changes reach the site by ${formatClearTime(dueAt)}: the whole cache clears 15 minutes after the last change, at most an hour after the first. Clear cache below to show them now.`}
            showIcon
            type="info"
          />
        ) : undefined
      }
      title="Cache"
      total={groups.length}
    />
  );
}
