"use client";

import { memo } from "react";
import { IDEWorkspace } from "@/ide/IDEWorkspace";
import type { ProjectItem, ProjectNode } from "@/data/projects";

interface ProjectsSectionProps {
  onProjectInspect?: (project: ProjectItem, file?: ProjectNode) => void;
}

export const ProjectsSection = memo(function ProjectsSection({
  onProjectInspect,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="w-full py-24">
      <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
            Interactive VS Code Workspace • 10 Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#241C15] sm:text-4xl">
            Project Explorer &amp; Architecture IDE
          </h2>
        </div>

        <div className="glass-card flex flex-wrap items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#241C15]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            4 Production
          </span>
          <span className="opacity-30">•</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
            3 Prototypes
          </span>
          <span className="opacity-30">•</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFE01B] ring-1 ring-[#241C15]/30" />
            3 Templates
          </span>
        </div>
      </div>

      <div className="w-full border-y border-[#7C3AED]/20 bg-[#F3E8FF]/60 px-4 py-5 sm:px-6 lg:px-10">
        <IDEWorkspace fullWidth onProjectInspect={onProjectInspect} />
      </div>
    </section>
  );
});
