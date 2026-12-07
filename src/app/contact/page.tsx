"use client";

import React, { useState } from "react";
import Navbar from "../(Header)/Navbar";
import FormspreeCard from "@/components/FormspreeCard";
import { Footer } from "@/components/Footer";
import { getContactInfo } from "@/lib/utils";
import { Github, Linkedin, ArrowUpRight, Mail, Copy, Check } from "lucide-react";

export default function ContactPage() {
  const { email, socials } = getContactInfo();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: no-op if clipboard API is unavailable
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-between pb-20 md:pb-0">
      {/* Top Navbar */}
      <Navbar />

      <div className="page-container py-10 md:py-16 space-y-8 flex-1">
        {/* Header Title Section */}
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-primary)]">
            Let&apos;s Connect
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-secondary)] leading-[1.55]">
            Reach out about founding engineering roles, AI product builds, or architecture consulting.
          </p>
        </div>

        {/* 2-Column Grid: Form on left, Direct channels on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Formspree Form */}
          <div className="lg:col-span-7">
            <FormspreeCard />
          </div>

          {/* Right Column: Direct Email & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
              <h2 className="text-base sm:text-lg font-bold text-[var(--color-primary)] tracking-tight">
                Other Ways to Reach Me
              </h2>

              <div className="space-y-3">
                {/* Direct Email + Copy Action */}
                <div className="surface-card rounded-xl p-4 flex items-center justify-between gap-2 border border-[var(--color-border)]">
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3.5 min-w-0 group flex-1"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-colors shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                        Direct Email
                      </h3>
                      <p className="text-xs text-[var(--color-secondary)] font-mono-code truncate">
                        {email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-code border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {socials.map((social) => {
                  const isGithub = social.platform.toLowerCase() === "github";
                  const isLinkedin = social.platform.toLowerCase() === "linkedin";

                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-card surface-card-hover rounded-xl p-4 flex items-center justify-between group border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-colors shrink-0">
                          {isGithub ? (
                            <Github className="w-5 h-5" />
                          ) : isLinkedin ? (
                            <Linkedin className="w-5 h-5" />
                          ) : (
                            <Mail className="w-5 h-5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                            {social.platform}
                          </h3>
                          <p className="text-xs text-[var(--color-secondary)] font-mono-code truncate">
                            {social.tagline}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--color-secondary)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Response Time Information Banner */}
        <div className="surface-card rounded-xl p-4 text-center border border-[var(--color-border)]">
          <p className="text-xs sm:text-sm text-[var(--color-secondary)]">
            <span className="font-semibold text-[var(--color-primary)] font-mono-code">
              Response time:
            </span>{" "}
            I typically respond within 24-48 hours.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
