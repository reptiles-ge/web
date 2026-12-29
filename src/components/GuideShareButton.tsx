"use client";

import { Check, Share } from "lucide-react";
import { useState } from "react";

export function GuideShareButton({
  copiedLabel,
  label,
  title,
  url,
}: {
  copiedLabel: string;
  label: string;
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onShare() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
      } catch {
        return;
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      aria-label={copied ? copiedLabel : label}
      className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--nw-line) bg-(--nw-card) text-(--nw-ink)"
      onClick={() => void onShare()}
      type="button"
    >
      {copied ? (
        <Check
          aria-hidden="true"
          className="size-[15px] text-(--nw-accent)"
          strokeWidth={2.4}
        />
      ) : (
        <Share aria-hidden="true" className="size-[15px]" strokeWidth={1.75} />
      )}
    </button>
  );
}
