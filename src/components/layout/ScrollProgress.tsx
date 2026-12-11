"use client";

import { useEffect, useRef } from "react";

/** Thin gradient bar at the top of the page showing how far you've scrolled. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      ref.current?.style.setProperty("transform", `scaleX(${Math.min(1, Math.max(0, p))})`);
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
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] pointer-events-none" aria-hidden>
      <div
        ref={ref}
        className="h-full origin-left scale-x-0 bg-linear-to-r from-[#6ec1ff] via-primary to-[#c9a8ff]"
      />
    </div>
  );
}
