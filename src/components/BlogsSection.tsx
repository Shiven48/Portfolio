"use client";

import React from "react";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import { getBlogs, Writing } from "@/lib/utils";
import { BlogsBackground } from "@/components/BlogsBackground";

export function BlogsSection({
  writings
}: {
  writings: Writing[];
}) {
  const displayedPosts = writings.length > 0 ? writings : [];
  const isDraftState = writings.length === 0;

  return (
    <section id="blogs" className="relative w-full py-16 md:py-20 overflow-hidden transition-colors">
      <BlogsBackground />

      <div className="relative z-10 page-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 mb-8 border-b border-[var(--color-border)] gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-primary)]">
              Selected writings
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-secondary)] font-mono-code mt-1">
              Deep dives into systems programming, machine learning, and software design.
            </p>
          </div>

          {/* Action button */}
          <div className="flex items-center gap-3">
            {isDraftState && (
              <span className="text-[11px] font-mono-code px-2.5 py-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-secondary)]">
                Drafts Pipeline
              </span>
            )}
            <a
              href="/writings"
              className="col-span-2 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl sm:rounded-full text-sm font-semibold btn-cta shadow-md hover:shadow-lg active:scale-[0.98] transition-all min-h-[46px]"
            >
              <span>All writings</span>
              <ArrowUpRight className="w-3.5 h-3.5 " />
            </a>
          </div>
        </div>

        {/* Adaptive Writings Grid: 1 item = featured horizontal card, 2 = 2-col, 3+ = 3-col */}
        {displayedPosts.length === 1 ? (
          (() => {
            const post = displayedPosts[0];
            return (
              <article className="surface-card rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 hover:border-[var(--color-accent)] transition-all duration-200 group">
                <div className="space-y-3 min-w-0 flex-1">
                  <div className="flex items-center flex-wrap gap-3">
                    <span className="text-[10px] font-mono-code font-semibold px-2.5 py-0.5 rounded-2xl border border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent)]/5">
                      {post.tag || "Article"}
                    </span>
                    <span className="text-[10px] font-mono-code uppercase text-[var(--color-secondary)]">
                      {post.type}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] font-mono-code text-[var(--color-secondary)]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.date || "2026"}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime || "5m"}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-primary)] leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-sm text-[var(--color-secondary)] leading-relaxed max-w-[65ch]">
                    {post.description}
                  </p>
                </div>

                <div className="pt-4 lg:pt-0 border-t lg:border-t-0 border-[var(--color-border)] shrink-0">
                  <a
                    href={post.url || "#blogs"}
                    className="w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold btn-outline-custom hover:border transition-all min-h-[42px]"
                  >
                    <span>
                      {post.type === "casestudy" ? "Read Case Study" : "Read Article"}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </article>
            );
          })()
        ) : (
          <div
            className={`grid grid-cols-1 ${
              displayedPosts.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
            } gap-6`}
          >
            {displayedPosts.map((post, idx) => (
              <div
                key={idx}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-[var(--color-accent)] transition-all duration-200 group hover:-translate-y-1"
              >
                <div className="space-y-3">
                  {/* Top Badge & Date */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono-code font-semibold px-2.5 py-0.5 rounded-2xl border border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent)]/5">
                      {post.tag || "Article"}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] font-mono-code text-[var(--color-secondary)]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.date || "2026"}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime || "5m"}
                      </span>
                    </div>
                  </div>

                  {/* Post Title */}
                  <h3 className="text-lg font-bold tracking-tight text-[var(--color-primary)] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  {/* Post Description */}
                  <p className="text-xs sm:text-sm text-[var(--color-secondary)] leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                {/* Bottom Card Action */}
                <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-mono-code">
                  <span className="text-[var(--color-secondary)] uppercase">
                    {post.type}
                  </span>
                  <a
                    href={post.url || "#blogs"}
                    className="inline-flex items-center gap-1 text-[var(--color-primary)] font-semibold transition-colors"
                  >
                    View <ArrowUpRight className="w-3.5 h-3.5 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty notice helper when in draft state */}
        {/* {isDraftState && (
          <div className="mt-6 p-4 rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/50 text-center text-xs font-mono-code text-[var(--color-secondary)]">
            <span className="text-[var(--color-accent)] font-semibold">Note:</span> Blog entries can be added directly to{" "}
            <code className="px-1.5 py-0.5 rounded bg-[var(--color-border)] text-[var(--color-primary)]">
              data/data.json → blogs
            </code>{" "}
            and will automatically populate here.
          </div>
        )} */}
      </div>
    </section>
  );
}
