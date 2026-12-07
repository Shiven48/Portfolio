"use client";

import React from "react";
import projectData from "@/../data/data.json";
import { GitBranch } from "lucide-react";

export function StatsBanner() {
  return (
    <div className="w-full py-8 border-y border-[var(--color-border)] bg-[var(--color-surface)]/50 transition-colors relative z-10">
      <div className="page-container flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Featured Highlight */}
        <div className="flex items-center gap-3 text-xs sm:text-sm font-mono-code text-[var(--color-secondary)]">
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
          <span>
            <strong className="text-[var(--color-primary)] font-semibold">
              Academic & Systems:
            </strong>{" "}
            {projectData.Academic.college_name} ({projectData.Academic.cgpa} CGPA)
          </span>
        </div>

        {/* Right: Quantifiable Stats */}
        <div className="flex items-center gap-4 text-xs font-mono-code text-[var(--color-accent)] font-semibold">
          <span className="flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" /> {projectData.projectMeta.ExperienceSection.length}+ Production Projects
          </span>
          <span className="text-[var(--color-border)]">·</span>
          <span>{projectData.Academic.location}</span>
        </div>
      </div>
    </div>
  );
}
