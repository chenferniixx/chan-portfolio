import { PROJECTS } from "@/constants/site";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-16" id="projects" aria-labelledby="projects-heading">
      <Reveal className="mb-12 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Selected work</p>
        <h2 id="projects-heading" className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          Things I&apos;ve <span className="gradient-text">shipped.</span>
        </h2>
      </Reveal>

      <div role="list">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} isLast={i === PROJECTS.length - 1} />
        ))}
      </div>
    </section>
  );
}
