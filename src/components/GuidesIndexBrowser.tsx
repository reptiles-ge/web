"use client";

import { Search } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

type Row = { id: string; node: ReactNode; text: string };

export function GuidesIndexBrowser({
  chips,
  emptyLabel,
  resetLabel,
  rows,
  searchable,
  searchLabel,
}: {
  chips: ReactNode;
  emptyLabel: string;
  resetLabel: string;
  rows: Row[];
  searchable: boolean;
  searchLabel: string;
}) {
  const inputId = useId();
  const filtersRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const needle = searchable ? query.trim().toLocaleLowerCase() : "";
  const visible = needle
    ? rows.filter((row) => row.text.toLocaleLowerCase().includes(needle))
    : rows;

  useEffect(() => {
    const active = filtersRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]',
    );
    const scroller = active?.parentElement;
    if (!active || !scroller) return;
    const overflow =
      active.getBoundingClientRect().right -
      scroller.getBoundingClientRect().right;
    if (overflow > 0) scroller.scrollLeft += overflow + 24;
  }, []);

  return (
    <>
      <div
        className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6"
        ref={filtersRef}
      >
        {searchable ? (
          <div className="px-6 lg:order-last lg:px-0">
            <div
              className="flex h-11 w-full items-center gap-2.5 rounded-full bg-white px-4 shadow-[0_1px_2px_rgba(14,20,17,0.05)] focus-within:ring-2 focus-within:ring-primary lg:w-[260px] dark:bg-card"
              role="search"
            >
              <Search
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
                strokeWidth={1.75}
              />
              <label className="sr-only" htmlFor={inputId}>
                {searchLabel}
              </label>
              <input
                className="h-[42px] min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-[16px] font-medium text-foreground outline-0 placeholder:text-muted-foreground placeholder:opacity-100 lg:text-[14px] [&::-webkit-search-cancel-button]:hidden"
                id={inputId}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchLabel}
                type="search"
                value={query}
              />
            </div>
          </div>
        ) : null}
        {chips}
      </div>
      <div className="px-6 lg:px-0">
        <ul className="mt-2 lg:mt-3.5 [&>li:first-child>a]:border-t-0">
          {visible.map((row) => (
            <li key={row.id}>{row.node}</li>
          ))}
        </ul>
        {visible.length === 0 ? (
          <div className="py-14" role="status">
            <p className="font-display text-[24px] font-semibold">
              {emptyLabel}
            </p>
            <button
              className="mt-5 h-12 cursor-pointer rounded-full border-0 bg-foreground px-[22px] text-[15px] font-medium text-background focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary"
              onClick={() => setQuery("")}
              type="button"
            >
              {resetLabel}
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
