import { Button, message, Popconfirm } from "antd";
import { useState } from "react";

import { SessionExpiredError } from "./adminResponse";

export const CONTENT_CLEAR_DESCRIPTION =
  "Every page except the species profiles renders fresh on its next visit, in every language: news, contributors, the home page, hubs and lists. Species profile pages keep their cache; clear one with its own Clear cache on the Species page.";

export function ClearCacheButton({
  danger,
  description,
  failure,
  label,
  onSessionExpired,
  run,
  size,
  title,
}: {
  danger?: boolean;
  description: string;
  failure: string;
  label: string;
  onSessionExpired: () => void;
  run: () => Promise<string>;
  size?: "middle" | "small";
  title: string;
}) {
  const [pending, setPending] = useState(false);
  const [messages, contextHolder] = message.useMessage();

  async function clear() {
    setPending(true);
    try {
      void messages.success(await run());
    } catch (error) {
      if (error instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      void messages.error(failure);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {contextHolder}
      <Popconfirm
        description={description}
        okText="Clear cache"
        onConfirm={() => void clear()}
        title={title}
      >
        <Button danger={danger} loading={pending} size={size}>
          {label}
        </Button>
      </Popconfirm>
    </>
  );
}
