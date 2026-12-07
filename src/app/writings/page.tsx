"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "../(Header)/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { ArrowUpRight } from "lucide-react";
import { getAllCaseStudies, getAllBlogs, Writing } from "@/lib/utils";

type FilterType = "all" | "casestudy" | "blog";

export default function WritingsPage() {
  const caseStudies: Writing[] = getAllCaseStudies();
  const allBlogs: Writing[] = getAllBlogs();
  const allWritings: Writing[] = useMemo(
    () => [...caseStudies, ...allBlogs],
    [caseStudies, allBlogs]
  );

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const displayedWritings = useMemo(() => {
    if (activeFilter === "casestudy") return caseStudies;
    if (activeFilter === "blog") return allBlogs;
    return allWritings;
  }, [activeFilter, caseStudies, allBlogs, allWritings]);

  // Group writings by Year extracted from date (e.g. "Oct 2026" -> "2026")
  const groupedByYear = useMemo(() => {
    const groups: Record<string, Writing[]> = {};
    displayedWritings.forEach((item) => {
      const match = item.date.match(/\b(20\d{2}|19\d{2})\b/);
      const year = match ? match[1] : "Recent";
      if (!groups[year]) groups[year] = [];
      groups[year].push(item);
    });
    // Sort years descending
    return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
  }, [displayedWritings]);

  return (
    <main className="min-h-screen flex flex-col justify-between selection:bg-[var(--color-accent)] selection:text-[var(--color-cta-text)] bg-[var(--color-background)]">
      <Navbar />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 flex-1">
        {/* Header */}
        <header className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span className="text-xs font-mono-code font-bold tracking-widest text-[var(--color-accent)] uppercase">
              WRITINGS & RESEARCH
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-primary)] mb-2">
            Writings
          </h1>
          <p className="text-xs sm:text-sm font-mono-code text-[var(--color-secondary)]">
            Systems engineering, machine learning pipelines, and technical postmortems.
          </p>
        </header>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 sm:gap-3 mb-10 overflow-x-auto pb-2 select-none">
          {/* ALL Pill */}
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono-code font-medium transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeFilter === "all"
                ? "bg-[var(--color-accent)] text-[var(--color-cta-text)] shadow-xs font-semibold"
                : "surface-card text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)]"
            }`}
          >
            <span>ALL</span>
            <span
              className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded-full ${
                activeFilter === "all"
                  ? "bg-[var(--color-cta-text)]/15 text-[var(--color-cta-text)]"
                  : "bg-[var(--color-border)] text-[var(--color-secondary)]"
              }`}
            >
              {allWritings.length}
            </span>
          </button>

          {/* Case study Pill */}
          <button
            type="button"
            onClick={() => setActiveFilter("casestudy")}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono-code font-medium transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeFilter === "casestudy"
                ? "bg-[var(--color-accent)] text-[var(--color-cta-text)] shadow-xs font-semibold"
                : "surface-card text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)]"
            }`}
          >
            <span>Case study</span>
            <span
              className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded-full ${
                activeFilter === "casestudy"
                  ? "bg-[var(--color-cta-text)]/15 text-[var(--color-cta-text)]"
                  : "bg-[var(--color-border)] text-[var(--color-secondary)]"
              }`}
            >
              {caseStudies.length}
            </span>
          </button>

          {/* Blogs Pill */}
          <button
            type="button"
            onClick={() => setActiveFilter("blog")}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono-code font-medium transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeFilter === "blog"
                ? "bg-[var(--color-accent)] text-[var(--color-cta-text)] shadow-xs font-semibold"
                : "surface-card text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-accent)]"
            }`}
          >
            <span>Blogs</span>
            <span
              className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded-full ${
                activeFilter === "blog"
                  ? "bg-[var(--color-cta-text)]/15 text-[var(--color-cta-text)]"
                  : "bg-[var(--color-border)] text-[var(--color-secondary)]"
              }`}
            >
              {allBlogs.length}
            </span>
          </button>
        </div>

        {/* Writings List grouped by Year */}
        {groupedByYear.length > 0 ? (
          <div className="space-y-12">
            {groupedByYear.map(([year, items]) => (
              <section key={year} aria-labelledby={`year-${year}`}>
                {/* Year Header with count */}
                <div className="flex items-baseline gap-2.5 mb-2 font-mono-code">
                  <h2
                    id={`year-${year}`}
                    className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-primary)]"
                  >
                    {year}
                  </h2>
                  <span className="text-xs sm:text-sm text-[var(--color-secondary)] font-normal">
                    ({items.length})
                  </span>
                </div>
                <div className="w-full border-b border-[var(--color-border)] mb-6" />

                {/* Articles List */}
                <div className="space-y-7">
                  {items.map((item, idx) => {
                    const isExternal = item.url.startsWith("http");
                    const LinkTag = isExternal ? "a" : Link;
                    const linkAttrs = isExternal
                      ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
                      : { href: item.url };

                    return (
                      <article key={`${item.url}-${idx}`} className="group">
                        <LinkTag
                          {...linkAttrs}
                          className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-lg"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                            {/* Date */}
                            <div className="text-xs sm:text-sm font-mono-code text-[var(--color-secondary)] sm:w-20 shrink-0 tracking-tight">
                              {item.date}
                            </div>

                            {/* Title (Highlight) + Tags */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="text-base sm:text-lg font-bold text-[var(--color-accent)] group-hover:underline leading-snug">
                                  {item.title}
                                </h3>
                                <ArrowUpRight className="w-4 h-4 text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-all shrink-0 mt-1 -translate-x-1 group-hover:translate-x-0" />
                              </div>

                              {/* Tags Subline */}
                              <div className="flex flex-wrap items-center gap-2 mt-1.5 font-mono-code text-xs text-[var(--color-secondary)]">
                                {item.tag && (
                                  <span className="font-semibold text-[var(--color-primary)]">
                                    {item.tag}
                                  </span>
                                )}
                                {item.tag && <span className="text-[var(--color-border)]">·</span>}
                                <span className="opacity-80">
                                  #{item.type === "casestudy" ? "case-study" : "blog"}
                                </span>
                                {item.readTime && (
                                  <>
                                    <span className="text-[var(--color-border)]">·</span>
                                    <span className="opacity-80">{item.readTime}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </LinkTag>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center font-mono-code border border-dashed border-[var(--color-border)] rounded-2xl p-8 bg-[var(--color-surface)]/40">
            <p className="text-sm text-[var(--color-primary)] font-medium mb-1">
              No entries found
            </p>
            <p className="text-xs text-[var(--color-secondary)]">
              No writings match the &quot;{activeFilter}&quot; filter.
            </p>
          </div>
        )}
      </div>

      <ContactSection />
    </main>
  );
}
