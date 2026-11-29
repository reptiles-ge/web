import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { ActivityMonthLevel } from "@/lib/speciesActivityMonths";

import { SpeciesActivityStrip } from "@/components/SpeciesActivityStrip";

const LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVELS: ActivityMonthLevel[] = [
  "off",
  "off",
  "edge",
  "on",
  "on",
  "on",
  "on",
  "on",
  "on",
  "edge",
  "edge",
  "off",
];

function renderStrip() {
  return render(
    <dl>
      <SpeciesActivityStrip
        ariaLabel="Most field records: April – September"
        label="When to see it"
        levels={LEVELS}
        monthLabels={LABELS}
        nowLabels={{
          edge: "Less active now",
          off: "Not seen now",
          on: "Active now",
        }}
        range="April – September"
      />
    </dl>,
  );
}

describe("SpeciesActivityStrip", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows the season and the month cells", () => {
    vi.useFakeTimers({ now: new Date("2026-05-15T12:00:00Z") });
    renderStrip();

    expect(screen.getByText("When to see it")).toBeTruthy();
    expect(screen.getByText("April – September")).toBeTruthy();
    const strip = screen.getByRole("img", {
      name: "Most field records: April – September",
    });
    const row = strip.firstElementChild;
    const cells = [...(row?.children ?? [])];
    expect(strip.children).toHaveLength(1);
    expect(row?.className).toContain("grid-cols-6");
    expect(row?.className).toContain("@min-[22rem]:grid-cols-12");
    expect(cells.map((cell) => cell.textContent)).toEqual(LABELS);
    expect(cells[3]?.className).toContain("bg-primary");
    expect(cells[2]?.className).toContain("inset_0_0_0_1.5px");
    expect(cells[0]?.className).toContain("bg-surface");
    expect(screen.queryByText(/field records/)).toBeNull();
  });

  it.each([
    ["2026-05-15T12:00:00Z", "Active now", "bg-primary/12"],
    ["2026-11-10T12:00:00Z", "Less active now", "bg-card"],
    ["2026-01-10T12:00:00Z", "Not seen now", "bg-surface"],
  ])("shows the chip for the Tbilisi month at %s", (now, text, tone) => {
    vi.useFakeTimers({ now: new Date(now) });
    renderStrip();

    expect(screen.getByText(text).className).toContain(tone);
    const cells = [
      ...(screen.getByRole("img").firstElementChild?.children ?? []),
    ];
    expect(
      cells.some((cell) => cell.className.includes("var(--foreground)")),
    ).toBe(false);
  });

  it("reads the month in Tbilisi time", () => {
    vi.useFakeTimers({ now: new Date("2026-03-31T21:30:00Z") });
    renderStrip();

    expect(screen.getByText("Active now")).toBeTruthy();
  });
});
