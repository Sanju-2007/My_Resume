"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";

export function About() {
  const { about, personal } = portfolioData;

  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-ink-border/60"
    >
      {/* Section Eyebrow */}
      <div className="mb-14 sm:mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-cobalt font-semibold">
          02 // About Me
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-primary mt-2">
          {about.headline}
        </h2>
      </div>

      {/* Clean Asymmetric Editorial Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Memorable Pull-Quote Hook (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-2xl sm:text-3xl font-serif italic text-ink-primary leading-snug border-l-2 border-cobalt pl-6">
            &ldquo;{about.leadParagraph}&rdquo;
          </p>
          <div className="pl-6 text-xs font-mono uppercase tracking-wider text-ink-muted">
            {personal.preferredName} · Hyderabad
          </div>
        </div>

        {/* Right Column: Conversational Intro Story (7 cols) */}
        <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-ink-secondary leading-relaxed font-normal">
          {about.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
