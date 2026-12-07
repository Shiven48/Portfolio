"use client";

import React from "react";
import { Mail, FileText, ArrowUpRight } from "lucide-react";
import { HeroBackground } from "@/components/HeroBackground";

const Herobody = () => {
  return (
    <section
      id="home"
      className="relative w-full pt-10 pb-12 sm:pt-14 sm:pb-16 md:pt-16 md:pb-20 overflow-hidden transition-colors"
    >
      <HeroBackground />

      <div className="relative z-10 page-container">
        <div className="flex flex-col items-start text-left max-w-4xl">

          {/* Main Thesis Headline */}
          <h1 className="max-w-[24ch] text-3xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--color-primary)] mb-5 sm:mb-6 text-balance">
            I&apos;m an{" "}
            <span className="text-[var(--color-accent)]">
              AI product engineer
            </span>{" "}
            who moves across edge AI, protocol engines, and core systems to ship production MVPs.
          </h1>

          {/* Supporting Summary */}
          <p className="max-w-[58ch] text-base sm:text-lg text-[var(--color-secondary)] font-normal leading-[1.55] mb-7 sm:mb-8 text-pretty">
            Founding engineer specializing in edge inference, diagnostic communication protocols
            (HL7/ASTM), and high-throughput production infrastructure.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href="#trajectory"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold btn-cta shadow-sm hover:shadow-md active:scale-[0.98] transition-all min-h-[46px]"
            >
              <span>See My Experience</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold btn-outline-custom shadow-xs hover:border-[var(--color-accent)] active:scale-[0.98] transition-all min-h-[46px]"
            >
              <Mail className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
              <span>Get in touch</span>
            </a>

            <a
              href="https://sg-res.tiiny.site"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold btn-outline-custom shadow-xs hover:border-[var(--color-accent)] active:scale-[0.98] transition-all min-h-[46px]"
            >
              <FileText className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herobody;
