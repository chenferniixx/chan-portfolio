"use client";

import { useRef } from "react";
import { useScrollVar } from "@/hooks/useScrollVar";
import { cssVars } from "@/lib/cssVars";

const TEXT =
  "Good frontend is felt before it is noticed. Fast to load. Effortless to use. Obsessed with the last pixel. I turn product ideas into interfaces that feel alive — and ship them clean enough that your team enjoys maintaining them.";

/** Apple-style: words light up one by one as you scroll through a pinned section. */
export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "pin");
  const words = TEXT.split(" ");

  return (
    <section ref={ref} className="relative h-[280vh]" aria-label="About my approach">
      <div className="sticky top-0 flex h-screen items-center justify-center px-6">
        <p
          className="max-w-5xl text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl"
          style={cssVars({ "--n": words.length })}
        >
          {words.map((w, i) => (
            <span key={i} className="stmt-word" style={cssVars({ "--i": i })}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
