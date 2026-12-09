"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, FileText, Play, X } from "lucide-react";
import { AssetMeta, getProjects, getProjectThumbnails, Project } from "@/lib/utils";

function toLoomEmbedUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed.includes("loom.com/share/")) {
    return trimmed.replace("loom.com/share/", "loom.com/embed/").split("?")[0];
  }
  return trimmed;
}

function ProjectAction({
  project,
  onWatchDemo,
}: {
  project: Project;
  onWatchDemo: (project: Project) => void;
}) {
  const hasCaseStudy = Boolean(project.isCaseStudyAvailable && project.caseStudyUrl);
  const hasLiveUrl = Boolean(!hasCaseStudy && project.isAccessibleByUrl && project.url);
  const hasLoom = Boolean(project.loomUrl && project.loomUrl.trim().length > 0);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {hasCaseStudy && project.caseStudyUrl ? (
        <Link
          href={project.caseStudyUrl}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold btn-cta transition-all min-h-[40px]"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Read Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      ) : hasLiveUrl ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold btn-cta transition-all min-h-[40px]"
        >
          <span>Visit Live</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span className="text-xs font-mono-code text-[var(--color-secondary)]">
          Private Production Build
        </span>
      )}

      {hasLoom && (
        <button
          type="button"
          onClick={() => onWatchDemo(project)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold btn-outline-custom transition-all min-h-[40px] cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 text-[var(--color-accent)]" />
          <span>
            {project.videoDuration
              ? `Watch Demo (${project.videoDuration})`
              : "Watch Demo"}
          </span>
        </button>
      )}
    </div>
  );
}

function DemoModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project.loomUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden shadow-xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-border)]">
          <div className="min-w-0">
            <h3
              id="demo-modal-title"
              className="text-sm sm:text-base font-bold text-[var(--color-primary)] truncate"
            >
              {project.title} — Walkthrough
            </h3>
            <p className="text-xs font-mono-code text-[var(--color-secondary)] truncate">
              {project.role}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full aspect-video bg-[var(--color-background)]">
          <iframe
            src={toLoomEmbedUrl(project.loomUrl)}
            title={`${project.title} demo walkthrough`}
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

function CleanAssetFrame({
  asset,
  title,
}: {
  asset?: AssetMeta;
  title: string;
}) {
  if (!asset) {
    return (
      <div className="w-full h-64 xl:h-72 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center text-xs font-mono-code text-[var(--color-secondary)]">
        Architecture &amp; Protocol System
      </div>
    );
  }

  return (
    <div className="w-full h-64 xl:h-72 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden flex items-center justify-center p-2">
      <Image
        src={asset.path}
        alt={asset.title || `${title} preview`}
        width={Number(asset.width) || 1200}
        height={Number(asset.height) || 800}
        className={
          asset.isportrait
            ? "h-full w-auto object-contain rounded"
            : "w-full h-full object-cover object-top rounded"
        }
      />
    </div>
  );
}

export function TrajectoryCoverflow() {
  const projects: Project[] = getProjects();
  const thumbnails: Record<string, AssetMeta> = getProjectThumbnails();

  // Desktop: always has one selected project in the right proof sheet
  const [selectedId, setSelectedId] = useState<number>(projects[0]?.id ?? 1);
  // Mobile: in-place accordion (first item open by default, tap any row to toggle)
  const [expandedId, setExpandedId] = useState<number | null>(projects[0]?.id ?? null);
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);

  const getAsset = (title: string) => thumbnails[title.toLocaleLowerCase()];
  const selectedProject = projects.find((p) => p.id === selectedId) ?? projects[0];

  return (
    <section id="trajectory" className="w-full py-12 md:py-16 transition-colors">
      <div className="page-container space-y-8">
        {/* Section Header */}
        <div className="pb-6 border-b border-[var(--color-border)]">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-primary)]">
            Where the systems shipped
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-secondary)] font-mono-code mt-1">
            Problem, architecture, and verifiable proof across production builds.
          </p>
        </div>

        {/* MOBILE (< lg): In-place Timeline Accordion (no cramped screenshots) */}
        <div className="lg:hidden relative pl-6 space-y-4">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-3 bottom-3 w-px bg-[var(--color-border)]"
          />

          {projects.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <div key={project.id} className="relative">
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-5 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                    isOpen
                      ? "bg-[var(--color-accent)] border-[var(--color-background)]"
                      : "bg-[var(--color-surface)] border-[var(--color-border)]"
                  }`}
                />

                <article
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? "bg-[var(--color-surface)] border-[var(--color-accent)]"
                      : "bg-[var(--color-surface)] border-[var(--color-border)]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    className="w-full text-left p-4 space-y-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[var(--color-primary)] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono-code text-[var(--color-accent)] mt-0.5">
                          {project.role}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-mono-code text-[var(--color-secondary)] pt-0.5">
                        <span>{isOpen ? "Hide" : "Tap to expand"}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[var(--color-accent)]" : ""
                          }`}
                        />
                      </span>
                    </div>

                    {!isOpen && (
                      <p className="text-xs text-[var(--color-secondary)] leading-[1.5] line-clamp-2">
                        {project.problemStatement}
                      </p>
                    )}
                  </button>

                  {/* In-place expanded details */}
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-[var(--color-border)] space-y-4">
                      <div>
                        <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--color-secondary)]">
                          Problem
                        </span>
                        <p className="text-sm text-[var(--color-primary)] leading-[1.55] mt-1">
                          {project.problemStatement}
                        </p>
                      </div>

                      {project.description?.[0] && (
                        <div>
                          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--color-accent)]">
                            How it was solved
                          </span>
                          <p className="text-sm text-[var(--color-secondary)] leading-[1.55] mt-1">
                            {project.description[0]}
                          </p>
                        </div>
                      )}

                      <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                        {project.highlights && project.highlights.length > 0 && (
                          <ul className="grid grid-cols-2 gap-1.5 list-none flex-1 min-w-[180px]">
                            {project.highlights.slice(0, 4).map((item, idx) => (
                              <li
                                key={idx}
                                title={item}
                                className="text-[11px] font-mono-code px-2 py-1 rounded border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-primary)] truncate text-center"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="shrink-0">
                          <ProjectAction
                            project={project}
                            onWatchDemo={setActiveDemoProject}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>

        {/* DESKTOP (lg+): Balanced Timeline Index + Proof Detail */}
        {selectedProject && (
          <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Vertical Timeline Index (fills height evenly) */}
            <div className="lg:col-span-4 relative pl-6 flex flex-col justify-between gap-4">
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-5 bottom-5 w-px bg-[var(--color-border)]"
              />

              {projects.map((project, index) => {
                const active = project.id === selectedProject.id;
                const hasCaseStudy = Boolean(project.isCaseStudyAvailable && project.caseStudyUrl);
                return (
                  <div key={project.id} className="relative flex-1 flex">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 top-6 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                        active
                          ? "bg-[var(--color-accent)] border-[var(--color-background)]"
                          : "bg-[var(--color-surface)] border-[var(--color-border)]"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                        active
                          ? "bg-[var(--color-surface)] border-[var(--color-accent)]"
                          : "bg-[var(--color-surface)]/50 border-[var(--color-border)] hover:border-[var(--color-secondary)]"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-base text-[var(--color-primary)] tracking-tight">
                            {project.title}
                          </span>
                          <span className="text-[11px] font-mono-code text-[var(--color-secondary)]">
                            {hasCaseStudy ? "   Case Study" : "Private Build"}
                          </span>
                        </div>
                        <p className="text-xs font-mono-code text-[var(--color-accent)]">
                          {project.role}
                        </p>
                        <p className="text-xs text-[var(--color-secondary)] leading-[1.5] line-clamp-2 pt-1">
                          {project.problemStatement}
                        </p>
                      </div>

                      {project.highlights && project.highlights.length > 0 && (
                        <div className="grid grid-cols-2 gap-1.5 pt-1">
                          {project.highlights.slice(0, 2).map((h, i) => (
                            <span
                              key={i}
                              title={h}
                              className="text-[10px] font-mono-code px-2 py-1 rounded border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-secondary)] truncate text-center"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right: Proof Detail Card */}
            <article className="lg:col-span-8 surface-card rounded-xl p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-primary)] tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-mono-code text-[var(--color-accent)] mt-0.5">
                    {selectedProject.role}
                  </p>
                </div>
                <ProjectAction
                  project={selectedProject}
                  onWatchDemo={setActiveDemoProject}
                />
              </div>

              <CleanAssetFrame
                asset={getAsset(selectedProject.title)}
                title={selectedProject.title}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--color-secondary)]">
                    Problem
                  </span>
                  <p className="text-sm text-[var(--color-primary)] leading-[1.55] mt-1">
                    {selectedProject.problemStatement}
                  </p>
                </div>
                {selectedProject.description?.[0] && (
                  <div>
                    <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--color-accent)]">
                      How it was solved
                    </span>
                    <p className="text-sm text-[var(--color-secondary)] leading-[1.55] mt-1">
                      {selectedProject.description[0]}
                    </p>
                  </div>
                )}
              </div>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <ul className="grid grid-cols-2 xl:grid-cols-4 gap-2 list-none pt-3 border-t border-[var(--color-border)]">
                  {selectedProject.highlights.slice(0, 4).map((item, idx) => (
                    <li
                      key={idx}
                      title={item}
                      className="text-xs font-mono-code px-2.5 py-1.5 rounded border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-primary)] truncate text-center"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </div>
        )}
      </div>

      {activeDemoProject && (
        <DemoModal
          project={activeDemoProject}
          onClose={() => setActiveDemoProject(null)}
        />
      )}
    </section>
  );
}
