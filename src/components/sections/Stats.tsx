import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

type StatsProps = { githubProjects?: number; contributions?: number };

export default function Stats({ githubProjects, contributions }: StatsProps) {
  const items = [
    { label: "Years building for the web", node: <CountUp value={6} suffix="+" /> },
    { label: "Projects on GitHub", node: <CountUp value={githubProjects} /> },
    {
      label: "Contributions in the last year",
      node:
        contributions != null && contributions >= 1000 ? (
          <CountUp value={contributions / 1000} decimals={1} suffix="k" />
        ) : (
          <CountUp value={contributions} />
        ),
    },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24" aria-label="Numbers">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 120} className="bg-surface-deep">
            <div className="p-10 text-center">
              <p className="gradient-text text-6xl font-extrabold tracking-tight md:text-7xl">{s.node}</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
