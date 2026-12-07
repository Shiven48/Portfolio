"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";

export function ContactSection() {
  return (
    <section id="contact" className="w-full pt-16 transition-colors relative">
      <div className="page-container relative z-10">
        {/* Top: Get in Touch Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-primary)]">
              Get in touch
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-secondary)] leading-relaxed">
              Always glad to talk shop - edge inference, distributed systems, and open source.
            </p>
          </div>

          {/* Quick links & Say Hello button */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/contact"
              className="col-span-2 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl sm:rounded-full text-sm font-semibold btn-cta shadow-md hover:shadow-lg active:scale-[0.98] transition-all min-h-[46px]"
            >
              <span>Say hello</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
