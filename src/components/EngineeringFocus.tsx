"use client";

import React, { useEffect, useRef, useState } from "react";
import type { EngineeringPillar } from "@/lib/utils";

interface EngineeringFocusProps {
  pillars: EngineeringPillar[];
}

function getGridClass(count: number): string {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-1 md:grid-cols-2";
  if (count === 3) return "grid-cols-1 md:grid-cols-3";
  if (count === 4) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
  return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
}

function RevealPillar({
  index,
  className,
  children,
}: {
  index: number;
  className: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(index * 70, 210)}ms` }}
      className={`${className} transition-all duration-500 ease-out md:opacity-100 md:translate-y-0 md:transition-colors ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      {children}
    </div>
  );
}

export function EngineeringFocus({ pillars }: EngineeringFocusProps) {
  if (!pillars || pillars.length === 0) return null;

  return (
    <section
      id="engineering-focus"
      aria-labelledby="engineering-focus-heading"
      className="w-full bg-[var(--color-surface)]/20 py-8 md:py-8 transition-colors"
    >
      <div className="page-container">
        {/* Section Header */}
        <div className="pb-6 border-b border-[var(--color-border)]">
          <h2
            id="engineering-focus-heading"
            className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-[1.2] text-[var(--color-primary)]"
          >
            What I build
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-secondary)] font-mono-code mt-1.5 max-w-[65ch]">
            The kind of work I do and what excites me most
          </p>
        </div>

        {/* Split-Rail Dossier Band */}
        <div className="rounded-lg border-b border-[var(--color-border)] overflow-hidden">
          <div
            className={`grid ${getGridClass(
              pillars.length
            )} md:divide-x md:divide-y-0 md:divide-x md:divide-[var(--color-border)]`}
          >
            {pillars.map((pillar, index) => (
              <RevealPillar
                key={pillar.id}
                index={index}
                className="py-6 sm:p-6 flex flex-col justify-between gap-5 hover:bg-[var(--color-background)]/40 border-b border-[var(--color-border)] last:border-b-0"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="text-lg font-semibold tracking-[-0.01em] leading-[1.35] text-[var(--color-primary)]">
                      {pillar.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xs font-mono-code text-[var(--color-accent)]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[var(--color-secondary)] leading-[1.55] max-w-[58ch]">
                    {pillar.summary}
                  </p>
                </div>

                {pillar.proof && (
                  <p className="hidden sm:block pt-3 border-t border-[var(--color-border)] text-xs font-mono-code font-medium tracking-[0.02em] text-[var(--color-accent)]">
                    {pillar.proof}
                  </p>
                )}
              </RevealPillar>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
