"use client";

import React, { useState } from "react";
import { ArrowDown, Download, User } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { InteractiveTilt } from "./InteractiveTilt";

export function Hero() {
  const { personal } = portfolioData;
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-16 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-grid-subtle opacity-70" />

      {/* Main Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">
        {/* Left Column: Editorial Typography & Narrative (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 pr-0 lg:pr-6">
          
          {/* Eyebrow Label */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider text-ink-secondary bg-canvas-pure border border-ink-border/80 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt animate-ping" />
              {personal.eyebrow}
            </span>
          </div>

          {/* Name & Headline in Oversized Precision Typography */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-[4.75rem] font-bold tracking-tight text-ink-primary leading-[1.04]">
              {personal.name}
            </h1>

            <p className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-ink-secondary tracking-tight font-normal leading-tight">
              {personal.headline}
            </p>
          </div>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl font-normal">
            {personal.subheadline}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-6 pt-2 pb-2 border-y border-ink-border/60 w-full max-w-sm">
            <div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-ink-primary">JNTUH</div>
              <div className="text-[11px] font-mono text-ink-muted uppercase">B.Tech CSE &apos;28</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-ink-primary">8.025</div>
              <div className="text-[11px] font-mono text-ink-muted uppercase">Current CGPA</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink-primary text-canvas hover:bg-ink-primary/90 text-sm font-medium tracking-tight shadow-card transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Explore Selected Work</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5 duration-200" />
            </a>

            <a
              href={personal.resumeUrl}
              download="Gurijala_Sri_Krishna_Sanjay_Varma_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-canvas-pure border border-ink-border hover:border-ink-secondary/50 text-ink-primary text-sm font-medium tracking-tight transition-all duration-200 hover:bg-canvas-subtle hover:-translate-y-0.5 shadow-xs"
            >
              <Download className="w-4 h-4 text-ink-secondary" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Tech stack ticker / badges */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-ink-muted font-mono">
            <span className="text-[11px] text-ink-secondary uppercase font-semibold">Focus:</span>
            <span>AI & Computer Vision</span>
            <span className="text-ink-border">•</span>
            <span>FastAPI & Python</span>
            <span className="text-ink-border">•</span>
            <span>Next.js & React</span>
            <span className="text-ink-border">•</span>
            <span>C++ & DSA</span>
            <span className="text-ink-border">•</span>
            <span>Free-Space Optics (OptiLign)</span>
          </div>
        </div>

        {/* Right Column: Personal Portrait Frame (5 cols) */}
        <div className="lg:col-span-5 relative w-full flex flex-col items-center justify-center">
          <InteractiveTilt maxTilt={5} glareOpacity={0.14} className="w-full max-w-md">
            <div className="relative aspect-[4/5] w-full rounded-3xl border border-ink-border/80 bg-canvas-pure p-3 shadow-card overflow-hidden">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-canvas-subtle border border-ink-border/60 flex items-center justify-center">
                {!imageError ? (
                  <img
                    src="/profile.jpg"
                    alt={personal.name}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <div className="w-20 h-20 rounded-2xl bg-ink-primary text-canvas flex items-center justify-center shadow-card">
                      <User className="w-9 h-9 stroke-[1.5]" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-ink-primary">
                        {personal.preferredName}
                      </div>
                      <p className="text-xs font-mono text-ink-muted leading-relaxed max-w-[220px]">
                        Add your photo at <code className="text-ink-primary">public/profile.jpg</code> to display it here.
                      </p>
                    </div>
                  </div>
                )}

                {/* Subtle Editorial Caption Strip */}
                <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl bg-canvas-pure/85 backdrop-blur-md border border-ink-border/60 flex items-center justify-between text-[11px] font-mono text-ink-secondary">
                  <span className="font-semibold text-ink-primary">{personal.monogram}</span>
                  <span>Hyderabad, India</span>
                </div>
              </div>
            </div>
          </InteractiveTilt>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="pt-12 flex items-center justify-between border-t border-ink-border/40 text-xs font-mono text-ink-muted">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-ink-muted/60" />
          <span>PORTFOLIO // 2025 EDITION</span>
        </div>

        <a
          href="#work"
          className="group flex items-center gap-2 hover:text-ink-primary transition-colors duration-200"
          aria-label="Scroll to work"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce group-hover:text-cobalt" />
        </a>

        <div className="hidden sm:block">
          <span>COORDINATES: 13.0827° N, 80.2707° E</span>
        </div>
      </div>
    </section>
  );
}

