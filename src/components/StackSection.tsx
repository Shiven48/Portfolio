"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getSkillSummary, type SkillSummary } from "@/lib/utils";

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
                  <h3 className="text-[11px] font-mono-code font-semibold uppercase tracking-[0.12em] text-[var(--color-secondary)] md:pt-2">
                    {category.key}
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
          )}
        </div>
      </div>
    </section>
  );
}

export function AboutStackSection() {
  return <StackSection skillSummary={getSkillSummary()} />;
}

// export function StackSection() {
//   const categories: CategoryConfig[] = getCategoryConfig();

//   return (
//     <div id="expertise" className="surface-card rounded-2xl p-5 sm:p-6 space-y-5 transition-colors">
//       {/* Header */}
//       <div className="pb-3 border-b border-[var(--color-border)] flex items-baseline justify-between gap-4">
//         <h2
//           id="expertise-title"
//           className="text-lg sm:text-xl font-bold tracking-tight text-[var(--color-primary)]"
//         >
//           Technical Skills
//         </h2>
//         <span className="text-xs font-mono-code text-[var(--color-secondary)] hidden sm:inline">
//           Core stack &amp; production tools
//         </span>
//       </div>

//       {/* Grouped Domain Rows */}
//       <div className="divide-y divide-[var(--color-border)]">
//         {categories.map((category) => (
//           <div
//             key={category.key}
//             className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-[170px_1fr] gap-3 md:gap-6 items-start"
//           >
//             <h3 className="text-[11px] font-mono-code font-semibold uppercase tracking-[0.12em] text-[var(--color-secondary)] md:pt-1.5">
//               {category.name}
//             </h3>

//             <ul className="flex flex-wrap gap-2 list-none">
//               {category.skills.map((skill) => (
//                 <li
//                   key={skill}
//                   className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-xs sm:text-[13px] font-medium text-[var(--color-primary)]"
//                 >
//                   <span
//                     aria-hidden="true"
//                     className="inline-flex items-center justify-center w-5 h-5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[9px] font-mono-code font-semibold text-[var(--color-secondary)] shrink-0"
//                   >
//                     {getMonogram(skill)}
//                   </span>
//                   <span>{skill}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
