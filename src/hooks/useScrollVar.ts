"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes scroll progress (0..1) to a `--p` CSS variable on the element.
 * - "pin":  element is taller than the viewport and has a sticky child; 0 → 1 while pinned
 * - "exit": 0 → 1 while the element scrolls out past the top of the viewport
 * - "view": 0 → 1 while the element travels through the viewport
 * CSS does the rest, so React never re-renders on scroll.
 */
export function useScrollVar(
  ref: RefObject<HTMLElement | null>,
  mode: "pin" | "exit" | "view" = "pin",
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "pin") p = -r.top / Math.max(1, r.height - vh);
      else if (mode === "exit") p = -r.top / Math.max(1, r.height);
      else p = (vh - r.top) / (vh + r.height);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, mode]);
}
