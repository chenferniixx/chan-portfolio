"use client";

import Image from "next/image";
import type { Project } from "@/types/project";

type ProjectCardProps = { project: Project };

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="min-w-[320px] md:min-w-[450px] bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl overflow-hidden flex flex-col group"
      role="listitem"
    >
      <div className="h-64 bg-[#283039] overflow-hidden relative">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(max-width: 768px) 320px, 450px"
          className="object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="w-full h-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px] absolute inset-0">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black text-sm font-bold px-6 py-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 hover:bg-white/90"
            aria-label={`Open ${project.title} (opens in new tab)`}
          >
            View Case Study
          </a>
        </div>
      </div>
      <div className="p-6 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-extrabold">{project.title}</h3>
          <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-1 rounded tabular-nums">
            {project.year}
          </span>
        </div>
        <p className="text-[#4a5568] dark:text-[#9dabb9] text-sm mb-4">
          {project.description}
        </p>
        <div className="flex gap-2 flex-wrap">
          {project.tags.map((tag, index) => (
            <span
              key={`${project.id}-${tag}-${index}`}
              className="text-[10px] px-2 py-1 bg-[#f0f4f8] dark:bg-[#283039] rounded text-primary font-bold"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
