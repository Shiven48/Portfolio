"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getSkillSummary, type SkillSummary } from "@/lib/utils";
import {
  SiC,
  SiCloudflare,
  SiCoolify,
  SiCrewai,
  SiCss,
  SiDocker,
  SiDrizzle,
  SiFastapi,
  SiGithubactions,
  SiGnubash,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSpringboot,
  SiSqlite,
  SiTanstack,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";

const SKILL_MONOGRAMS: Record<string, IconType | string> = {
  python: SiPython,
  typescript: SiTypescript,
  javascript: SiJavascript,
  bash: SiGnubash,
  java: "JV",
  c: SiC,
  docker: SiDocker,
  "github actions": SiGithubactions,
  cloudflare: SiCloudflare,
  coolify: SiCoolify,
  "react.js": SiReact,
  "next.js": SiNextdotjs,
  "node.js": SiNodedotjs,
  tanstack: SiTanstack,
  fastapi: SiFastapi,
  tailwindcss: SiCss,
  "spring boot": SiSpringboot,
  CrewAI: SiCrewai,
  "antigravity": "AGY",
  postgresql: SiPostgresql,
  sqlite: SiSqlite,
  drizzle: SiDrizzle,
  prisma: SiPrisma,
};

function getFallbackMonogram(skill: string): string {
  const words = skill.trim().split(/\s+/);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return skill.slice(0, 2).toUpperCase();
}

function resolveSkillEntry(skill: string): IconType | string {
  if (skill in SKILL_MONOGRAMS) {
    return SKILL_MONOGRAMS[skill];
  }
  const lower = skill.toLowerCase();
  const matchedKey = Object.keys(SKILL_MONOGRAMS).find(
    (key) => key.toLowerCase() === lower
  );
  if (matchedKey) {
    return SKILL_MONOGRAMS[matchedKey];
  }
  return getFallbackMonogram(skill);
}

function SkillBadge({ skill }: { skill: string }) {
  const entry = resolveSkillEntry(skill);

  return (
    <li className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-xs sm:text-[13px] font-medium text-[var(--color-primary)]">
      {typeof entry === "string" ? (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-5 h-5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[9px] font-mono-code font-semibold text-[var(--color-secondary)] shrink-0"
        >
          {entry}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-5 h-5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-secondary)] shrink-0"
        >
          {React.createElement(entry, { className: "w-3.5 h-3.5", })}
        </span>
      )}
      <span>{skill}</span>
    </li>
  );
}

interface StackSectionProps {
  skillSummary: SkillSummary;
}

export function StackSection({ skillSummary }: StackSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!skillSummary || skillSummary.categories.length === 0) return null;

  const { categories, totalCount, previewSkills } = skillSummary;
  const remainingCount = Math.max(0, totalCount - previewSkills.length);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="w-full py-12 md:py-16 transition-colors"
    >
      <div className="page-container space-y-8">
        {/* Section Header with More/Less Toggle */}
        <div className="pb-6 border-b border-[var(--color-border)] flex items-end justify-between gap-4">
          <div>
            <h2
              id="stack-heading"
              className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-[1.2] text-[var(--color-primary)]"
            >
              Production stack
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-secondary)] font-mono-code mt-1.5 max-w-[65ch]">
              Languages, infrastructure, and AI tooling used across shipped systems.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="stack-ledger-panel"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[11px] font-mono-code font-medium uppercase tracking-wider text-[var(--color-primary)] transition-colors shrink-0 min-h-[38px] cursor-pointer"
          >
            <span>{isOpen ? "Less" : `All ${totalCount}`}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[var(--color-secondary)] transition-transform duration-200 ${
                isOpen ? "rotate-180 text-[var(--color-accent)]" : ""
              }`}
            />
          </button>
        </div>

        {/* Collapsed Preview vs. Expanded Categorized Ledger */}
        <div
          id="stack-ledger-panel"
          className="surface-card rounded-xl p-5 sm:p-6 transition-colors"
        >
          {!isOpen ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ul className="flex flex-wrap items-center gap-2 list-none">
                {previewSkills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
                {remainingCount > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => setIsOpen(true)}
                      className="px-3 py-1.5 rounded-lg border border-dashed border-[var(--color-border)] hover:border-[var(--color-accent)] text-xs font-mono-code text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                    >
                      +{remainingCount} more
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-border)]">
              {categories.map((category) => (
                <div
                  key={category.key}
                  className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-3 md:gap-6 items-start"
                >
                  <h3 className="text-[11px] font-mono-code font-semibold uppercase tracking-[0.12em] md:pt-2 text-[var(--color-accent)]">
                    {category.key}
                  </h3>

                  <ul className="flex flex-wrap gap-2 list-none">
                    {category.skills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function AboutStackSection() {
  return <StackSection skillSummary={getSkillSummary()} />;
}