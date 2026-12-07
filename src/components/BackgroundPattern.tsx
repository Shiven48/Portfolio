"use client";

import React, { useEffect, useState } from "react";

export type PatternType =
  | "grid"
  | "column-guides"
  | "paper-grain"
  | "none";

export function BackgroundPattern() {
  const [pattern, setPattern] = useState<PatternType>("paper-grain");

  useEffect(() => {
    const savedPattern = localStorage.getItem("portfolio-pattern") as PatternType;
    if (savedPattern) {
      setPattern(savedPattern);
    }

    const handlePatternChange = (e: Event) => {
      const customEvent = e as CustomEvent<PatternType>;
      if (customEvent.detail) {
        setPattern(customEvent.detail);
      }
    };

    window.addEventListener("pattern-change", handlePatternChange);
    return () => {
      window.removeEventListener("pattern-change", handlePatternChange);
    };
  }, []);

  const getPatternClass = () => {
    switch (pattern) {
      case "grid":
        return "pattern-grid";
      case "column-guides":
        return "pattern-column-guides";
      case "paper-grain":
        return "pattern-paper-grain";
      case "none":
        return "pattern-none";
      default:
        return "pattern-grid";
    }
  };

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 transition-all duration-300 overflow-hidden"
    >
      {/* Pattern Canvas */}
      <div
        className={`absolute inset-0 ${getPatternClass()} transition-opacity duration-300`}
      />
    </div>
  );
}
