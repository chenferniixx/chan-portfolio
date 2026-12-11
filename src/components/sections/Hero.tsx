"use client";

import { useRef, type PointerEvent } from "react";
import { useScrollVar } from "@/hooks/useScrollVar";
import { cssVars } from "@/lib/cssVars";

const HEADLINE = ["I", "build", "interfaces", "people", "remember."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "pin");

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      className="hero relative h-[170vh]"
      aria-labelledby="hero-heading"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* ambient light that follows the cursor */}
        <div className="hero-spotlight absolute inset-0" aria-hidden />
        <div className="hero-orb hero-orb-a" aria-hidden />
        <div className="hero-orb hero-orb-b" aria-hidden />
        <div className="grid-fade absolute inset-0" aria-hidden />

        <div className="hero-content relative z-10 max-w-[1100px] px-6 text-center">
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur"
             style={cssVars({ "--d": "0ms" })}>
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Available for work · Bangkok
          </p>

          <h2
            id="hero-heading"
            className="mt-8 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl md:text-8xl"
          >
            {HEADLINE.map((w, i) => (
              <span
                key={w}
                className="hero-word inline-block pr-[0.25em]"
                style={cssVars({ "--d": `${150 + i * 90}ms` })}
              >
                <span className={i >= 2 ? "gradient-text" : ""}>{w}</span>
                <span className="sr-only"> </span>
              </span>
            ))}
          </h2>

          <p
            className="hero-in mx-auto mt-8 max-w-2xl text-lg text-white/60 md:text-xl"
            style={cssVars({ "--d": "700ms" })}
          >
            Frontend developer crafting fast, accessible, pixel-perfect web
            products with React, Next.js and TypeScript.
          </p>

          <div
            className="hero-in mt-10 flex flex-wrap items-center justify-center gap-4"
            style={cssVars({ "--d": "850ms" })}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition hover:scale-[1.04] hover:shadow-[0_0_40px_-4px_rgba(244,143,199,0.7)]"
            >
              Hire me
              <span className="material-symbols-outlined text-base! transition-transform group-hover:translate-x-1" aria-hidden>
                arrow_forward
              </span>
            </a>
            <a
              href="#projects"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              See the work
            </a>
          </div>
        </div>

        <div className="hero-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-white/40" aria-hidden>
          Scroll
          <span className="block h-10 w-px bg-linear-to-b from-white/60 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
