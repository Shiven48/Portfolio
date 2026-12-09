"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import type { Project } from "@/lib/utils";

interface OpenSourceSectionProps {
  projects: Project[];
}

function getArtifactBadge(project: Project): string {
  const reg = project.packageRegistry?.toLowerCase().trim();
  if (reg === "pypi") return "PYPI · OPEN SOURCE";
  if (reg === "npm") return "NPM · OPEN SOURCE";
  if (reg === "github") return "GITHUB · OPEN SOURCE";
  return "PUBLIC BUILD · WEB";
}

function getCopyTarget(project: Project): string {
  if (project.installCmd && project.installCmd.trim().length > 0) {
    return project.installCmd.trim();
  }
  return project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function CopyCommandBox({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable; ignore silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy: ${value}`}
      className="w-full lg:w-[260px] flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] hover:border-[var(--color-accent)] text-xs font-mono-code text-[var(--color-primary)] transition-colors min-h-[42px] cursor-pointer"
    >
      <span className="truncate text-left">
        {copied ? "Copied to clipboard" : value}
      </span>
      {copied ? (
        <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-[var(--color-secondary)] shrink-0" />
      )}
    </button>
  );
}

export function OpenSourceSection({ projects }: OpenSourceSectionProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="w-full py-12 md:py-16 transition-colors"
    >
      <div className="relative z-10 page-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 mb-8 border-b border-[var(--color-border)] gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-primary)]">
              Open source &amp; artifacts
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-secondary)] font-mono-code mt-1">
              Public libraries, protocol tooling, and shipped side builds you can install or inspect.
            </p>
          </div>

          {/* Action button */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Shiven48"
              className="col-span-2 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl sm:rounded-full text-sm font-semibold btn-cta shadow-md hover:shadow-lg active:scale-[0.98] transition-all min-h-[46px]"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Structured Horizontal Rows (Desktop) / Stacked Cards (Mobile) */}
        <div className="flex flex-col gap-4">
          {projects.map((project) => {
            const summary = project.description?.[0] || project.problemStatement;
            const isGitHub = project.url?.toLowerCase().includes("github.com");
            const copyValue = getCopyTarget(project);
            const badgeLabel = getArtifactBadge(project);

            return (
              <article
                key={project.id}
                className="surface-card rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-8 hover:border-[var(--color-accent)] transition-colors"
              >
                {/* Left: Identity, Summary & Highlight Tags */}
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="flex items-center justify-between lg:justify-start gap-3 flex-wrap">
                    <h3 className="text-lg font-bold tracking-[-0.01em] leading-[1.35] text-[var(--color-primary)]">
                      {project.title}
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-mono-code font-medium uppercase tracking-[0.06em] px-2.5 py-0.5 rounded bg-[var(--color-accent)]/10 text-[var(--color-accent)] shrink-0">
                      {badgeLabel}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--color-secondary)] leading-[1.55] max-w-[60ch]">
                    {summary}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5 list-none pt-1">
                      {project.highlights.slice(0, 4).map((item, idx) => (
                        <li
                          key={idx}
                          className="text-[11px] font-mono-code px-2.5 py-1 rounded bg-[var(--color-background)] text-[var(--color-secondary)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Right (Desktop) / Bottom (Mobile): Copy Command + Outbound Pill */}
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-[var(--color-border)]">
                  {copyValue && <CopyCommandBox value={copyValue} />}

                  {project.isAccessibleByUrl && project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold btn-outline-custom transition-all min-h-[42px]"
                    >
                      <span>{isGitHub ? "View on GitHub" : "Visit Live"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
