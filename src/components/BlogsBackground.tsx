"use client";

import React from "react";
import { motion } from "framer-motion";

export function BlogsBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* 1. Base Canvas Layer */}
      <div className="absolute inset-0 bg-[var(--color-background,#111412)]" />

      {/* 2. Atmospheric Ambient Spotlights (Accent-colored blooms) */}
      {/* Primary Accent Spotlight centered around the geometric reticle */}
      <div
        className="absolute -right-28 sm:-right-16 md:right-[-4%] lg:right-[6%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] lg:w-[840px] lg:h-[840px] rounded-full blur-3xl opacity-60 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-accent,#B5C98B) 22%, transparent) 0%, color-mix(in srgb, var(--color-accent,#B5C98B) 6%, transparent) 46%, transparent 72%)",
        }}
      />

      {/* Secondary Accent Spotlight on top-left to illuminate the section heading subtly */}
      <div
        className="absolute -left-24 -top-20 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-accent,#B5C98B) 16%, transparent) 0%, transparent 68%)",
        }}
      />

      {/* Tertiary soft ambient floor glow at bottom */}
      <div
        className="absolute left-1/3 -bottom-24 w-[400px] h-[300px] rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, color-mix(in srgb, var(--color-accent,#B5C98B) 14%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* 3. Pure CSS Architectural Accent CAD Grid (No SVG) */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in srgb, var(--color-accent,#B5C98B) 9%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--color-accent,#B5C98B) 9%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 70% 50%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 50%, black 20%, transparent 75%)",
        }}
      />

      {/* 4. Fine Architectural Telemetry & Tech Accents (Pure CSS, No SVG) */}
      {/* Top-Right Index & CSS Crosshair */}
      {/* <div className="absolute top-8 right-6 sm:right-12 flex items-center gap-3 opacity-45 pointer-events-none"> */}
        {/* <span className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-[var(--color-accent,#B5C98B)]">
          SEC // 02 · ARCHIVE
        </span> */}
        {/* CSS crosshair without SVG */}
        {/* <div className="relative w-3.5 h-3.5 flex items-center justify-center">
          <div className="absolute w-full h-[1px] bg-[var(--color-accent,#B5C98B)]" />
          <div className="absolute h-full w-[1px] bg-[var(--color-accent,#B5C98B)]" />
        </div> */}
      {/* </div> */}

      {/* Top-Left Corner Bracket (Pure CSS) */}
      <div className="absolute top-8 left-6 sm:left-12 w-3.5 h-3.5 border-t border-l border-[var(--color-accent,#B5C98B)] opacity-30 pointer-events-none" />

      {/* Bottom-Left Architectural Metadata Line */}
      {/* <div className="hidden lg:flex absolute bottom-10 left-8 sm:left-12 flex-col gap-1.5 opacity-35 pointer-events-none">
        <div className="w-16 h-[1px] bg-[var(--color-accent,#B5C98B)] opacity-60" />
        <span className="text-[9px] font-mono-code tracking-[0.25em] text-[var(--color-accent,#B5C98B)] uppercase">
          INDEX.PUBLICATIONS // FEED
        </span>
      </div> */}

      {/* 6. Text Readability Scrim (Soft radial mask over left/card region) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 35% 50%, var(--color-background,#111412) 0%, transparent 68%)",
          opacity: 0.55,
        }}
      />

      {/* 7. Top & Bottom Edge Dissolves: Seamlessly blending into neighbor sections */}
      <div
        className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[var(--color-background,#111412)] via-[var(--color-background,#111412)]/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[var(--color-background,#111412)] via-[var(--color-background,#111412)]/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}
