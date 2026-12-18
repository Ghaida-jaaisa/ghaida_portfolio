"use client";

import { useState } from "react";
import type { Project } from "@/lib/portfolio/types";
import { useReveal } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionLabel } from "./primitives";

type WorkSectionProps = {
  projects: Project[];
  categories: string[];
};

export function WorkSection({ projects, categories }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState("Featured");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : activeCategory === "Featured"
        ? projects.filter((project) => project.featured)
        : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      className="bg-[#434F03] px-6 py-28 text-[#F0E8CD] md:px-12 md:py-40"
    >
      <Reveal>
        <div
          id="projects"
          className="mb-10 flex items-end justify-between border-b border-[#F0E8CD]/25 pb-5"
        >
          <SectionLabel index="03" className="text-[#987E29]">
            Selected work
          </SectionLabel>
          <p className="hidden font-serif text-lg italic opacity-70 sm:block">
            A collection of useful things
          </p>
        </div>
      </Reveal>

      <Reveal variant="fade" className="mb-12">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-4 py-2 font-sans text-xs transition-[color,background-color,border-color,transform] duration-300 hover:scale-[1.03] active:scale-[0.98]",
                activeCategory === category
                  ? "border-[#F0E8CD] bg-[#F0E8CD] text-[#434F03]"
                  : "border-[#F0E8CD]/30 text-[#F0E8CD]/70 hover:border-[#F0E8CD]",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </Reveal>

      <div key={activeCategory} className="flex flex-col gap-5">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            delay={index < 4 ? index * 80 : 0}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const { ref, inView, style } = useReveal<HTMLElement>(delay);

  return (
    <article
      ref={ref}
      data-inview={inView ? "" : undefined}
      style={style}
      className="reveal group grid gap-6 border-b border-[#F0E8CD]/25 py-8 md:grid-cols-2 md:items-center md:gap-12 md:py-12"
    >
      {/* Project Image */}
      <div className="project-media">
        <div className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-lg bg-[#F0E8CD]/5">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Project Details */}
      <div className="flex flex-col items-center">
        <h2 className="project-title font-serif text-3xl leading-tight md:text-5xl">
          {project.title}
        </h2>

        <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[#F0E8CD]/65 text-center ">
          {project.text}
        </p>

        <p
          className={cn(
            "mt-6 inline-block rounded-full px-3 py-1 font-sans text-[10px] uppercase tracking-[0.15em] text-[#F0E8CD]",
            project.tone,
          )}
        >
          {project.award}
        </p>

        <p className="mt-3 font-sans text-xs uppercase tracking-[0.16em] text-[#987E29]">
          {project.type} · {project.stack}
        </p>

        <div className="mt-6 flex flex-wrap gap-5 font-sans text-xs uppercase tracking-[0.18em]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#987E29] underline-offset-4 transition-colors duration-300 hover:text-[#987E29] active:opacity-70"
            >
              GitHub ↗
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#987E29] underline-offset-4 transition-colors duration-300 hover:text-[#987E29] active:opacity-70"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
