"use client";

import React from "react";
import { getContactInfo } from "@/lib/utils";

export function Footer() {
  const { name, surname, role, socials } = getContactInfo();

  return (
    <footer className="w-full py-6 border-t border-[var(--color-border)] mt-auto">
      <div className="page-container flex flex-col sm:flex-row items-center justify-between text-xs font-mono-code text-[var(--color-secondary)] gap-4">
        <div>
          © {new Date().getFullYear()} {name} {surname} · {role}
        </div>
        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              {social.platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

