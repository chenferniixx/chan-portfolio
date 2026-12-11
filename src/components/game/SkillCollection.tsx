import { SKILLS } from "@/constants/skills";

type SkillCollectionProps = { found: ReadonlySet<string> };

/** Shows which skills the player has shot so far; a CTA appears when all are collected. */
export default function SkillCollection({ found }: SkillCollectionProps) {
  const complete = SKILLS.every((s) => found.has(s));

  return (
    <div className="text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">
        Skills collected · {found.size}/{SKILLS.length}
      </p>

      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {SKILLS.map((skill) => {
          const on = found.has(skill);
          return (
            <li
              key={skill}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold transition-all duration-500 ${
                on
                  ? "border-primary/60 bg-primary/15 text-white shadow-[0_0_24px_-6px_rgba(244,143,199,0.8)]"
                  : "border-white/10 text-white/25"
              }`}
            >
              {skill}
            </li>
          );
        })}
      </ul>

      {complete ? (
        <p className="mt-6 text-lg font-bold">
          You found my whole stack.{" "}
          <a href="#contact" className="gradient-text underline underline-offset-4">
            Let&apos;s build something →
          </a>
        </p>
      ) : null}
    </div>
  );
}
