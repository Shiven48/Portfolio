"use client";

import React from "react";
import { getCategoryConfig, type CategoryConfig } from "@/lib/utils";

const SKILL_MONOGRAMS: Record<string, string> = {
  python: "PY",
  typescript: "TS",
  javascript: "JS",
  bash: "SH",
  java: "JV",
  c: "C",
  docker: "DK",
  "github actions": "GA",
  cloudflare: "CF",
  coolify: "CL",
  "ci/cd": "CI",
  "model serving": "MS",
  monitoring: "MN",
  "react.js": "RC",
  "next.js": "NX",
  "node.js": "ND",
  tanstack: "TQ",
  fastapi: "FA",
  tailwindcss: "TW",
  "spring boot(core/data/security)": "SB",
  crewai: "CR",
  "antigravity sdk": "AG",
  postgresql: "PG",
  mysql: "MY",
  sqlite: "SQ",
  drizzle: "DZ",
  prisma: "PR",
  hibernate: "HB",
};

function getMonogram(skill: string): string {
  const key = skill.toLowerCase().trim();
  if (SKILL_MONOGRAMS[key]) return SKILL_MONOGRAMS[key];
  const parts = skill.replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return skill.slice(0, 2).toUpperCase();
}

export function AboutExpertiseCard() {
  const categories: CategoryConfig[] = getCategoryConfig();

  return (
    <div id="expertise" className="surface-card rounded-2xl p-5 sm:p-6 space-y-5 transition-colors">
      {/* Header */}
      <div className="pb-3 border-b border-[var(--color-border)] flex items-baseline justify-between gap-4">
        <h2
          id="expertise-title"
          className="text-lg sm:text-xl font-bold tracking-tight text-[var(--color-primary)]"
        >
          Technical Skills
        </h2>
        <span className="text-xs font-mono-code text-[var(--color-secondary)] hidden sm:inline">
          Core stack &amp; production tools
        </span>
      </div>

      {/* Grouped Domain Rows */}
      <div className="divide-y divide-[var(--color-border)]">
        {categories.map((category) => (
          <div
            key={category.key}
            className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-[170px_1fr] gap-3 md:gap-6 items-start"
          >
            <h3 className="text-[11px] font-mono-code font-semibold uppercase tracking-[0.12em] text-[var(--color-secondary)] md:pt-1.5">
              {category.name}
            </h3>

            <ul className="flex flex-wrap gap-2 list-none">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-xs sm:text-[13px] font-medium text-[var(--color-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-5 h-5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[9px] font-mono-code font-semibold text-[var(--color-secondary)] shrink-0"
                  >
                    {getMonogram(skill)}
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
