"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";

type TocItem = { id: string; label: string };

const ACTIVE_LINE_VIEWPORT_RATIO = 0.3;

export function GuideArticleToc({
  heading,
  items,
  navLabel,
}: {
  heading: string;
  items: TocItem[];
  navLabel: string;
}) {
  const [activeId, setActiveId] = useState<null | string>(null);

  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      const line = window.innerHeight * ACTIVE_LINE_VIEWPORT_RATIO;
      let current: null | string = items[0]?.id ?? null;
      for (const item of items) {
        const target = document.getElementById(item.id);
        if (target && target.getBoundingClientRect().top <= line) {
          current = item.id;
        }
      }
      setActiveId(current);
    }
    function schedule() {
      if (frame === 0) frame = window.requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-(--nw-muted) uppercase">
        {heading}
      </p>
      <nav
        aria-label={navLabel}
        className="mt-3.5 border-l-2 border-(--nw-line) pl-3.5"
      >
        {items.map((item, index) => {
          const active = item.id === activeId;
          return (
            <a
              aria-current={active ? "location" : undefined}
              className={cn(
                "relative flex gap-3 py-[9px] text-[14px] leading-[1.4] transition-colors hover:text-(--nw-ink)",
                active
                  ? "font-semibold text-(--nw-ink) before:absolute before:inset-y-0 before:-left-4 before:w-0.5 before:bg-(--nw-accent)"
                  : "text-(--nw-muted)",
              )}
              href={`#${item.id}`}
              key={item.id}
            >
              <b
                className={cn(
                  "w-[22px] shrink-0 text-[12px] font-bold tabular-nums",
                  active ? "text-(--nw-accent)" : "text-(--nw-sep)",
                )}
              >
                {itemNumber(index)}
              </b>
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

export function GuideArticleTocDisclosure({
  items,
  navLabel,
  summary,
}: {
  items: TocItem[];
  navLabel: string;
  summary: string;
}) {
  return (
    <details className="group rounded-[20px] bg-(--nw-card) px-[18px]">
      <summary className="flex h-[52px] cursor-pointer list-none items-center justify-between text-[14.5px] font-semibold text-(--nw-ink) [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronDown
          aria-hidden="true"
          className="size-[18px] shrink-0 text-(--nw-muted) transition-transform group-open:rotate-180"
          strokeWidth={1.75}
        />
      </summary>
      <nav aria-label={navLabel} className="pb-2">
        {items.map((item, index) => (
          <a
            className="flex gap-3 border-t border-(--nw-line-soft) py-2.5 text-[14px] leading-[1.4] text-(--nw-muted)"
            href={`#${item.id}`}
            key={item.id}
          >
            <b className="w-[22px] shrink-0 text-[12px] font-bold text-(--nw-sep) tabular-nums">
              {itemNumber(index)}
            </b>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}

function itemNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}
