import { PROJECTS } from "@/constants/site";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section className="space-y-6" id="projects" aria-labelledby="projects-heading">
      <div className="flex items-end justify-between px-2">
        <div>
          <p className="text-primary font-bold text-xs tracking-[0.2em] uppercase mb-2">
            Portfolio
          </p>
          <h2 id="projects-heading" className="text-2xl md:text-3xl font-extrabold">
            Selected Works
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="size-10 rounded-full border border-[#e5e7eb] dark:border-[#283039] flex items-center justify-center hover:bg-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label="Previous projects"
          >
            <span className="material-symbols-outlined" aria-hidden>
              chevron_left
            </span>
          </button>
          <button
            type="button"
            className="size-10 rounded-full border border-[#e5e7eb] dark:border-[#283039] flex items-center justify-center hover:bg-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label="Next projects"
          >
            <span className="material-symbols-outlined" aria-hidden>
              chevron_right
            </span>
          </button>
        </div>
      </div>
      <div className="flex overflow-x-auto gap-6 pb-4 no-scrollbar" role="list">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
