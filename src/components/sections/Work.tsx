import SystemRow from "@/components/work/SystemRow";
import Reveal from "@/components/ui/Reveal";
import { SYSTEMS } from "@/constants/systems";

export default function Work() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-24" id="work" aria-labelledby="work-heading">
      <Reveal className="mb-12 md:mb-16">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Experience</p>
        <h2 id="work-heading" className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          Systems I&apos;ve <span className="gradient-text">built.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-white/60">
          {SYSTEMS.length} production web applications for hospitals, universities and enterprises —
          frontend end to end. Most are internal products behind company logins, so there are no
          public links. I&apos;m happy to walk through them in an interview.
        </p>
      </Reveal>

      <ul>
        {SYSTEMS.map((system, i) => (
          <Reveal key={system.id} delay={Math.min(i, 3) * 60}>
            <SystemRow system={system} index={i} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
