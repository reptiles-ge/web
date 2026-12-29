import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { activeSectionId, useScrollFrame } from "@/lib/useScrollFrame";

function addSection(id: string, top: number) {
  const element = document.createElement("section");
  element.id = id;
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
  document.body.append(element);
}

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("activeSectionId", () => {
  it("returns the last section above the line", () => {
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(1000);
    addSection("one", -200);
    addSection("two", 250);
    addSection("three", 900);
    expect(activeSectionId(["one", "two", "three"], 0.3, null)).toBe("two");
  });

  it("falls back when no section has reached the line", () => {
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(1000);
    addSection("one", 600);
    expect(activeSectionId(["one", "missing"], 0.3, "one")).toBe("one");
    expect(activeSectionId(["one"], 0.3, null)).toBeNull();
  });
});

describe("useScrollFrame", () => {
  it("measures on mount and once per frame while scrolling", () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });
    const cancel = vi.spyOn(window, "cancelAnimationFrame");
    const onFrame = vi.fn();
    const { unmount } = renderHook(() => useScrollFrame(onFrame));
    expect(onFrame).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("resize"));
    expect(frames).toHaveLength(1);
    frames[0]?.(0);
    expect(onFrame).toHaveBeenCalledTimes(2);

    window.dispatchEvent(new Event("scroll"));
    unmount();
    expect(cancel).toHaveBeenCalledWith(2);
    window.dispatchEvent(new Event("scroll"));
    expect(frames).toHaveLength(2);
  });
});
