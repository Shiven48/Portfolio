"use client";

import React from "react";
import { Priority, ProjectHighlight, getHighlightProjects } from "@/lib/utils";
import { Briefcase } from "lucide-react";
import { ExperienceAndProjectHighlightsCard } from "./ExperienceAndProjectHighlightsCard";

export function AboutExperienceCard() {
  const experiences: ProjectHighlight[] = getHighlightProjects(Priority.Experience);

  return (
    <div 
      id="professional-experience"
      className="surface-card rounded-2xl p-5 sm:p-6 transition-all duration-300"
    >
      {/* Header */}
      <div className="pb-3 border-b border-[var(--color-border)] flex items-center justify-between gap-4">
        <div>
          <h2
            id="experience-title"
            className="text-lg sm:text-xl font-bold tracking-tight text-[var(--color-primary)]"
          >
            Professional Experience
          </h2>
        </div>
        <Briefcase className="w-4 h-4 text-[var(--color-secondary)] opacity-50" />
      </div>

      {/* Timeline Items */}
      <ul className="list-none divide-y divide-[var(--color-border)]">
        {experiences.map((exp, index) => (
         <ExperienceAndProjectHighlightsCard key={index} index={index} data={exp} />
        ))}
      </ul>
    </div>
  );
}
