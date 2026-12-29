"use client";

import { useEffect, useEffectEvent } from "react";

export function activeSectionId(
  ids: readonly string[],
  viewportRatio: number,
  fallback: null | string,
) {
  const line = window.innerHeight * viewportRatio;
  let current = fallback;
  for (const id of ids) {
    const target = document.getElementById(id);
    if (target && target.getBoundingClientRect().top <= line) current = id;
  }
  return current;
}

export function useScrollFrame(onFrame: () => void) {
  const run = useEffectEvent(onFrame);

  useEffect(() => {
    let frame = 0;

    function measure() {
      frame = 0;
      run();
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
  }, []);
}
