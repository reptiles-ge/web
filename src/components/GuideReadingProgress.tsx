"use client";

import { useState } from "react";

import { useScrollFrame } from "@/lib/useScrollFrame";

export function GuideReadingProgress({ targetId }: { targetId: string }) {
  const [state, setState] = useState({ progress: 0, top: 0 });

  useScrollFrame(() => {
    const target = document.getElementById(targetId);
    const header = document.querySelector("body header");
    const top = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    if (!target) return setState({ progress: 0, top });
    const rect = target.getBoundingClientRect();
    const total = rect.height - window.innerHeight + top;
    const progress =
      total > 0 ? Math.min(1, Math.max(0, (top - rect.top) / total)) : 1;
    setState({ progress, top });
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 z-50 h-[3px] rounded-r-[3px] bg-(--nw-accent) transition-[width] duration-150 ease-out motion-reduce:transition-none"
      style={{ top: state.top - 2, width: `${state.progress * 100}%` }}
    />
  );
}
