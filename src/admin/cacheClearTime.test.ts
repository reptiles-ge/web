import { describe, expect, it } from "vitest";

import { formatClearTime } from "./cacheClearTime";

describe("formatClearTime", () => {
  it("shows the time in Tbilisi", () => {
    expect(formatClearTime("2026-11-29T10:15:00.000Z")).toBe("14:15");
  });
});
