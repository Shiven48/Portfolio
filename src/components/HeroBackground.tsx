"use client";

import React from "react";
import { motion } from "framer-motion";

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* 1. Base Hero Canvas Layer (contained exclusively to hero) */}
      <div className="absolute inset-0 bg-[var(--color-background,#111412)]" />

      {/* 2. Atmospheric Ambient Spotlights */}
      {/* Primary Lichen-tinted soft glow centered around the geometric emblem */}
      <div
        className="absolute -right-24 md:right-[-5%] lg:right-[5%] top-1/2 -translate-y-1/2 w-[550px] h-[550px] sm:w-[700px] sm:h-[700px] lg:w-[900px] lg:h-[900px] rounded-full blur-3xl opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(181, 201, 139, 0.08) 0%, rgba(24, 28, 25, 0.6) 42%, transparent 72%)",
        }}
      />

      {/* Secondary subtle cool illumination on top-left to balance composition */}
      <div
        className="absolute -left-20 -top-20 w-[450px] h-[450px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(233, 236, 228, 0.035) 0%, transparent 65%)",
        }}
      />

      {/* 3. Subtle Archival Paper Grain overlay for tactile editorial finish */}
      <div className="absolute inset-0 pattern-paper-grain opacity-25 mix-blend-overlay" />

      {/* 4. Fine Architectural Registration Crosses / Tech Accents */}
      <div className="absolute top-8 left-8 sm:left-12 flex items-center gap-3 opacity-40">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="var(--color-border,#2A302B)"
          strokeWidth="1.2"
        >
          <line x1="8" y1="2" x2="8" y2="14" />
          <line x1="2" y1="8" x2="14" y2="8" />
        </svg>
        {/* <span className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-[var(--color-secondary)] opacity-70">
          SYS // 01
        </span> */}
      </div>

      {/* <div className="hidden lg:block absolute bottom-12 left-8 sm:left-12 opacity-35">
        <div className="w-16 h-[1px] bg-[var(--color-border,#2A302B)] mb-2" />
        <span className="text-[9px] font-mono-code tracking-[0.25em] text-[var(--color-secondary)] uppercase">
          INDEX.ROOT
        </span>
      </div> */}

      {/* 5. The Monumental Geometric Emblem (Tripartite Propeller / Insignia) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -right-28 sm:-right-20 md:-right-10 lg:right-[2%] xl:right-[6%] top-1/2 -translate-y-1/2 w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] md:w-[740px] md:h-[740px] lg:w-[860px] lg:h-[860px] xl:w-[940px] xl:h-[940px] opacity-45 sm:opacity-60 md:opacity-85 lg:opacity-95 transition-opacity"
      >
        <svg
          viewBox="-400 -400 800 800"
          className="w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          aria-hidden="true"
        >
          <defs>
            {/* Soft inner vignette gradient for the emblem */}
            <radialGradient id="emblem-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B5C98B" stopOpacity="0.05" />
              <stop offset="60%" stopColor="#181C19" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#111412" stopOpacity="0" />
            </radialGradient>

            {/* Left curved facet gradient */}
            <linearGradient
              id="facet-left-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#252D26" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#1C221E" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#151916" stopOpacity="0.98" />
            </linearGradient>

            {/* Right faceted blade gradient (subtly lighter for 3D architectural relief) */}
            <linearGradient
              id="facet-right-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#2E372F" stopOpacity="0.98" />
              <stop offset="60%" stopColor="#222A23" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#181D19" stopOpacity="0.9" />
            </linearGradient>

            {/* Subtle accent edge stroke */}
            <linearGradient
              id="facet-edge-glow"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#B5C98B" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#2A302B" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2A302B" stopOpacity="0.2" />
            </linearGradient>

            {/* Master Definition for 1 Blade (rotated 3 times at 120deg) */}
            <g id="propeller-blade">
              {/* Left Facet: Sweeping curved scoop at bottom, vertical inner slit edge, flare at top */}
              <path
                d="M -7,-100
                   L -7,-280
                   L -26,-330
                   L -68,-330
                   L -84,-260
                   L -84,-150
                   C -84,-85 -42,-52 -7,-52
                   Z"
                fill="url(#facet-left-grad)"
                stroke="url(#facet-edge-glow)"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />

              {/* Right Facet: Chamfered outer edge, vertical inner slit edge, extends deeper into central hub */}
              <path
                d="M 7,-100
                   L 7,-280
                   L 26,-330
                   L 68,-330
                   L 84,-260
                   L 84,-135
                   L 46,-48
                   L 7,-16
                   Z"
                fill="url(#facet-right-grad)"
                stroke="url(#facet-edge-glow)"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </g>
          </defs>

          {/* Core ambient backing */}
          <circle cx="0" cy="0" r="360" fill="url(#emblem-core-glow)" />

          {/* Tripartite Blades radiating at 0deg, 120deg, and 240deg */}
          <g>
            <use href="#propeller-blade" transform="rotate(0)" />
            <use href="#propeller-blade" transform="rotate(120)" />
            <use href="#propeller-blade" transform="rotate(240)" />
          </g>

          {/* Central negative hub subtle accent dot */}
          <circle
            cx="0"
            cy="0"
            r="3"
            fill="var(--color-accent,#B5C98B)"
            opacity="0.3"
          />
        </svg>
      </motion.div>

      {/* 6. Text Readability Scrim (Soft radial mask over left/center area) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 35% 50%, var(--color-background,#111412) 0%, transparent 65%)",
          opacity: 0.65,
        }}
      />

      {/* 7. Bottom Edge Dissolve: Seamlessly merges hero section into following sections */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-background,#111412)] via-[var(--color-background,#111412)]/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

