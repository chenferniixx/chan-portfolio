import { SKILLS } from "@/constants/skills";
import Reveal from "./Reveal";

function Row({ reverse = false }: { reverse?: boolean }) {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const items = [...SKILLS, ...SKILLS, ...SKILLS, ...SKILLS];
  return (
    <div className="marquee" data-reverse={reverse} aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 gap-4 pr-4">
            {items.map((s, i) => (
              <span
                key={`${dup}-${i}`}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-8 py-4 text-2xl font-extrabold tracking-tight text-white/80 md:text-4xl"
              >
                {s}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="overflow-hidden py-32" id="skills" aria-labelledby="skills-heading">
      <Reveal className="mb-14 px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Stack</p>
        <h2 id="skills-heading" className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          Tools I <span className="gradient-text">reach for.</span>
        </h2>
        <p className="sr-only">{SKILLS.join(", ")}</p>
      </Reveal>
      <div className="space-y-4">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
