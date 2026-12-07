"use client";

import React from "react";
import { motion } from "framer-motion";

export function ContactBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* 1. Base Hero Canvas Layer (contained exclusively to hero) */}
      <div className="absolute inset-0 bg-[var(--color-accent,#111412)]" />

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

    
      <div className="hidden lg:block absolute bottom-12 left-8 sm:left-12 opacity-35">
        <div className="w-16 h-[1px] bg-[var(--color-border,#2A302B)] mb-2" />
        <span className="text-[9px] font-mono-code tracking-[0.25em] text-[var(--color-secondary)] uppercase">
          INDEX.ROOT
        </span>
      </div>
      
      {/* 6. Text Readability Scrim (Soft radial mask over left/center area) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 35% 50%, var(--color-accent,#111412) 0%, transparent 65%)",
          opacity: 0.65,
        }}
      />

      {/* 7. Bottom Edge Dissolve: Seamlessly merges hero section into following sections */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-accent,#111412)] via-[var(--color-accent,#111412)]/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

