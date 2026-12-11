import { SKILLS } from "@/constants/skills";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";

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
        <Marquee items={SKILLS} />
        <Marquee items={SKILLS} reverse />
      </div>
    </section>
  );
}
