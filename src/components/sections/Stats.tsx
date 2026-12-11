import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { SYSTEMS } from "@/constants/systems";

const STATS = [
  { label: "Years building for the web", value: 6, suffix: "+" },
  { label: "Enterprise systems shipped", value: SYSTEMS.length, suffix: "" },
] as const;

export default function Stats() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24" aria-label="Numbers">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 120} className="bg-surface-deep">
            <div className="p-10 text-center">
              <p className="gradient-text text-6xl font-extrabold tracking-tight md:text-7xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
