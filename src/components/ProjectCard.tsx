"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { useScrollVar } from "@/hooks/useScrollVar";
import type { Project } from "@/types/project";

type ProjectCardProps = { project: Project; index: number; isLast: boolean };

/**
 * Cards pin to the top and the next one slides over them,
 * while the covered card shrinks and dims (--p drives it, see globals.css).
 */
export default function ProjectCard({ project, index, isLast }: ProjectCardProps) {
  const wrap = useRef<HTMLDivElement>(null);
  useScrollVar(wrap, "exit");

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
  }
  function onLeave(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }

  return (
    <div ref={wrap} className="stack-wrap" role="listitem" data-last={isLast}>
      <article
        className="stack-card sticky overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1017]"
        style={{ top: `${5 + index * 1.25}rem` }}
      >
        <div className="grid md:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
            <div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                <span className="tabular-nums text-primary">0{index + 1}</span>
                <span className="h-px w-8 bg-white/20" />
                <span>{project.year}</span>
              </div>
              <h3 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">{project.title}</h3>
              <p className="mt-4 max-w-md text-white/60">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-white/80">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:scale-[1.04]"
              aria-label={`Open ${project.title} live demo (opens in new tab)`}
            >
              Live demo
              <span className="material-symbols-outlined text-base! transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden>
                north_east
              </span>
            </a>
          </div>

          <div
            className="tilt-stage relative min-h-72 bg-linear-to-br from-primary/20 via-transparent to-violet-500/20 p-6 md:p-10"
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <div className="tilt-item relative h-full min-h-64 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 768px) 90vw, 520px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
