"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
};

/** Counts from 0 to `value` once, when scrolled into view. */
export default function CountUp({ value, decimals = 0, suffix = "", prefix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || value == null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (reduce) return setN(value);
      const start = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        setN(value * (1 - Math.pow(1 - k, 4)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value]);

  if (value == null) return <span ref={ref}>—</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}
