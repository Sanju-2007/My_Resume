"use client";

import React, { useEffect, useId, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  Cpu,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Sparkles,
  GitBranch,
} from "lucide-react";
import { Project } from "@/data/portfolio";
import { ProjectCardVisual } from "./SelectedWork";

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ProjectModalProps {
  project: Project | null;
  originRect: OriginRect | null;
  onClose: () => void;
}

interface ProjectScrollExperienceProps {
  project: Project;
  titleId: string;
  onClose: () => void;
}

function ProjectScrollExperience({
  project,
  titleId,
  onClose,
}: ProjectScrollExperienceProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project.id]);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 145,
    damping: 26,
    mass: 0.45,
  });

  // Centered title stays in the middle throughout the scroll runway, then scales & clears
  const titleScale = useTransform(smoothProgress, [0, 0.72, 0.94], [1, 1.12, 1.28]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.78, 0.96], [1, 1, 0]);
  const titleY = useTransform(smoothProgress, [0, 0.94], [0, -28]);

  const hintOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  // 7 staggered floating windows — varied sizes, perimeter locations, sequential timings
  // Window 1: UI Preview Showcase (Upper-Left, Large)
  const w1X = useTransform(smoothProgress, [0, 0.46], [-210, -450]);
  const w1Y = useTransform(smoothProgress, [0, 0.46], [-155, -265]);
  const w1Scale = useTransform(smoothProgress, [0, 0.14, 0.34, 0.46], [0.76, 0.96, 1.12, 1.3]);
  const w1Opacity = useTransform(smoothProgress, [0, 0.12, 0.34, 0.46], [0.85, 1, 0.95, 0]);

  // Window 2: Problem Statement (Lower-Right, Medium-Wide)
  const w2X = useTransform(smoothProgress, [0.08, 0.56], [225, 480]);
  const w2Y = useTransform(smoothProgress, [0.08, 0.56], [160, 275]);
  const w2Scale = useTransform(smoothProgress, [0.08, 0.24, 0.42, 0.56], [0.48, 0.92, 1.1, 1.28]);
  const w2Opacity = useTransform(smoothProgress, [0.08, 0.22, 0.42, 0.56], [0, 0.98, 0.95, 0]);

  // Window 3: System Pipeline & Components (Upper-Right, Wide)
  const w3X = useTransform(smoothProgress, [0.18, 0.66], [210, 465]);
  const w3Y = useTransform(smoothProgress, [0.18, 0.66], [-150, -270]);
  const w3Scale = useTransform(smoothProgress, [0.18, 0.34, 0.52, 0.66], [0.46, 0.92, 1.1, 1.28]);
  const w3Opacity = useTransform(smoothProgress, [0.18, 0.32, 0.52, 0.66], [0, 0.98, 0.95, 0]);

  // Window 4: Key Metrics & Category (Lower-Left, Compact-Medium)
  const w4X = useTransform(smoothProgress, [0.28, 0.74], [-225, -475]);
  const w4Y = useTransform(smoothProgress, [0.28, 0.74], [150, 265]);
  const w4Scale = useTransform(smoothProgress, [0.28, 0.44, 0.6, 0.74], [0.46, 0.94, 1.12, 1.3]);
  const w4Opacity = useTransform(smoothProgress, [0.28, 0.42, 0.6, 0.74], [0, 0.98, 0.95, 0]);

  // Window 5: My Engineering Contribution (Mid-Left, Wide)
  const w5X = useTransform(smoothProgress, [0.4, 0.84], [-275, -520]);
  const w5Y = useTransform(smoothProgress, [0.4, 0.84], [-10, -35]);
  const w5Scale = useTransform(smoothProgress, [0.4, 0.56, 0.72, 0.84], [0.45, 0.94, 1.12, 1.28]);
  const w5Opacity = useTransform(smoothProgress, [0.4, 0.54, 0.72, 0.84], [0, 0.98, 0.95, 0]);

  // Window 6: Key Engineering Features (Mid-Right, Large)
  const w6X = useTransform(smoothProgress, [0.5, 0.92], [275, 520]);
  const w6Y = useTransform(smoothProgress, [0.5, 0.92], [15, 40]);
  const w6Scale = useTransform(smoothProgress, [0.5, 0.66, 0.8, 0.92], [0.45, 0.94, 1.12, 1.28]);
  const w6Opacity = useTransform(smoothProgress, [0.5, 0.64, 0.8, 0.92], [0, 0.98, 0.95, 0]);

  // Window 7: Technology Stack & Repo (Upper-Center-Left, Wide)
  const w7X = useTransform(smoothProgress, [0.6, 0.98], [-90, -290]);
  const w7Y = useTransform(smoothProgress, [0.6, 0.98], [-175, -295]);
  const w7Scale = useTransform(smoothProgress, [0.6, 0.76, 0.88, 0.98], [0.45, 0.95, 1.12, 1.26]);
  const w7Opacity = useTransform(smoothProgress, [0.6, 0.74, 0.88, 0.98], [0, 0.98, 0.95, 0]);

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div
      ref={scrollContainerRef}
      className="h-screen w-full overflow-y-auto overscroll-contain bg-[#050505] text-white relative"
    >
      {/* Fixed Top Bar inside Overlay */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-mono text-neutral-300">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: project.accentColor || "#315EFB" }}
          />
          <span className="truncate max-w-[200px] sm:max-w-xs">
            {project.title.split("—")[0].trim()}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto p-2.5 rounded-full bg-black/75 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md transition-colors"
          aria-label="Close project review"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* STAGE 1: Extended 340vh Scroll Runway with 7 Staggered Rich Windows */}
      {!prefersReducedMotion && (
        <div ref={stageRef} className="relative h-[340vh] -mt-16">
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-6">
            {/* Ambient Spotlight */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${project.accentColor || "#315EFB"}44, transparent 62%)`,
              }}
            />

            {/* Window 1: UI Preview Showcase */}
            <motion.div
              style={{ x: w1X, y: w1Y, scale: w1Scale, opacity: w1Opacity }}
              className="pointer-events-none absolute z-10 w-64 sm:w-80 min-h-[220px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl will-change-transform"
            >
              <ProjectCardVisual project={project} />
            </motion.div>

            {/* Window 2: Compact Problem Statement */}
            <motion.div
              style={{ x: w2X, y: w2Y, scale: w2Scale, opacity: w2Opacity }}
              className="pointer-events-none absolute z-10 w-60 sm:w-72 rounded-2xl border border-rose-400/25 bg-[#120D10]/95 backdrop-blur-md p-4 shadow-2xl space-y-1.5 will-change-transform"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-rose-300 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                Problem
              </div>
              <p className="text-xs text-neutral-200 leading-relaxed">
                {project.problem}
              </p>
            </motion.div>

            {/* Window 3: Control Flow & Modules */}
            <motion.div
              style={{ x: w3X, y: w3Y, scale: w3Scale, opacity: w3Opacity }}
              className="pointer-events-none absolute z-10 w-68 sm:w-[360px] rounded-2xl border border-indigo-400/25 bg-[#0D101B]/95 backdrop-blur-md p-5 shadow-2xl space-y-3 will-change-transform"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                <GitBranch className="w-3.5 h-3.5" />
                Control Flow
              </div>
              <p className="text-xs font-mono text-neutral-200 leading-relaxed">
                {project.architectureDetails?.flowDescription || project.solution}
              </p>
              {project.architectureDetails?.components && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.architectureDetails.components.slice(0, 4).map((comp, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-200 border border-white/10"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Window 4: Key Engineering Metrics */}
            <motion.div
              style={{ x: w4X, y: w4Y, scale: w4Scale, opacity: w4Opacity }}
              className="pointer-events-none absolute z-10 w-64 sm:w-72 rounded-2xl border border-sky-400/25 bg-[#0B121D]/95 backdrop-blur-md p-5 shadow-2xl space-y-3 will-change-transform"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-sky-300 font-semibold">
                <span>Performance Metrics</span>
                <span className="text-neutral-400">{project.year}</span>
              </div>
              <div className="space-y-2">
                {project.metrics?.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-mono"
                  >
                    <span className="text-neutral-300">{m.label}</span>
                    <span className="text-white font-bold">{m.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Window 5: What It Solves */}
            <motion.div
              style={{ x: w5X, y: w5Y, scale: w5Scale, opacity: w5Opacity }}
              className="pointer-events-none hidden sm:block absolute z-10 w-80 rounded-2xl border border-cobalt/35 bg-[#0C1226]/95 backdrop-blur-md p-5 shadow-2xl space-y-2 will-change-transform"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300 font-semibold">
                What It Solves
              </div>
              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {project.solution}
              </p>
            </motion.div>

            {/* Window 6: Key Engineering Features */}
            <motion.div
              style={{ x: w6X, y: w6Y, scale: w6Scale, opacity: w6Opacity }}
              className="pointer-events-none hidden sm:block absolute z-10 w-80 rounded-2xl border border-emerald-400/25 bg-[#0A1612]/95 backdrop-blur-md p-5 shadow-2xl space-y-2.5 will-change-transform"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-semibold">
                Key Engineering Features
              </div>
              <div className="space-y-2">
                {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-neutral-200 leading-snug"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Window 7: Technology Stack & Repository */}
            <motion.div
              style={{ x: w7X, y: w7Y, scale: w7Scale, opacity: w7Opacity }}
              className="pointer-events-none absolute z-10 w-68 sm:w-80 rounded-2xl border border-white/20 bg-[#121216]/95 backdrop-blur-md p-5 shadow-2xl space-y-3 will-change-transform"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                <span>Technology Stack</span>
                <span className="text-sky-300">Sanju-2007</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/10 text-white border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Subtle Center Protection Scrim so Title in the Middle always stays crisp */}
            <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.82)_0%,rgba(5,5,5,0.35)_38%,transparent_70%)]" />

            {/* Centered Project Title (stays in the middle during the scroll sequence) */}
            <motion.div
              style={{
                scale: titleScale,
                opacity: titleOpacity,
                y: titleY,
              }}
              className="relative z-30 text-center max-w-2xl space-y-3 px-4 will-change-transform"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-sky-300 border border-white/15 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </div>

              <h1
                id={titleId}
                className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)]"
              >
                {project.title.split("—")[0].trim()}
              </h1>

              <p className="text-sm sm:text-lg font-serif italic text-neutral-200 max-w-xl mx-auto">
                {project.tagline}
              </p>
            </motion.div>

            {/* Bottom Scroll Prompt */}
            <motion.button
              type="button"
              onClick={scrollToDetails}
              style={{ opacity: hintOpacity }}
              className="absolute bottom-8 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-neutral-200 backdrop-blur-md transition-colors"
            >
              <span>Scroll to explore windows &amp; details</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </motion.button>
          </div>
        </div>
      )}

      {/* STAGE 2: Full Project Details & Bottom Git Repo Link */}
      <div
        ref={detailsRef}
        className="relative z-30 max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-20"
      >
        <div className="bg-canvas-pure text-ink-primary rounded-3xl border border-ink-border shadow-float overflow-hidden">
          <div
            className="h-1.5 w-full"
            style={{ backgroundColor: project.accentColor || "#315EFB" }}
          />

          <div className="p-6 sm:p-8 md:p-10 space-y-8">
            {/* Details Header */}
            <div className="space-y-3 border-b border-ink-border/60 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-canvas-subtle text-ink-secondary border border-ink-border/60">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-ink-muted">
                  {project.year}
                </span>
                {project.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cobalt-subtle text-cobalt border border-cobalt/20">
                    {project.badge}
                  </span>
                )}
              </div>

              <h2
                id={prefersReducedMotion ? titleId : undefined}
                className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-primary"
              >
                {project.title}
              </h2>
              <p className="text-base sm:text-lg text-ink-secondary font-serif italic">
                {project.tagline}
              </p>
            </div>

            {/* Key Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-canvas-subtle border border-ink-border/60">
                {project.metrics.map((m, i) => (
                  <div key={i} className="space-y-0.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                      {m.label}
                    </div>
                    <div className="text-xl sm:text-2xl font-mono font-bold text-ink-primary">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Compact Problem + Expanded What It Solves */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-4 space-y-1.5 p-4 rounded-2xl border border-rose-200/70 bg-rose-50/35 self-start">
                <h3 className="text-[11px] font-mono uppercase tracking-wider text-rose-700 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  Problem Statement
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="md:col-span-8 space-y-2 p-5 rounded-2xl border border-emerald-200/70 bg-emerald-50/35">
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  What It Solves &amp; How It Works
                </h3>
                <p className="text-sm text-ink-primary leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Role & Contribution */}
            <div className="p-5 rounded-2xl border border-cobalt/20 bg-cobalt-subtle/40 space-y-1.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-cobalt font-semibold">
                My Engineering Contribution
              </h3>
              <p className="text-sm text-ink-primary leading-relaxed">
                {project.contribution}
              </p>
            </div>

            {/* Step-by-Step Control Flow & System Modules */}
            {project.architectureDetails && (
              <div className="space-y-4 p-5 rounded-2xl border border-ink-border/80 bg-canvas/70">
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-secondary font-semibold flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-cobalt" />
                  Control Flow &amp; Execution Pipeline
                </h3>

                {/* Visual Step-by-Step Control Flow */}
                <div className="flex flex-wrap items-center gap-2">
                  {project.architectureDetails.flowDescription
                    .split(/\s*(?:->|→)\s*/)
                    .filter(Boolean)
                    .map((step, sIdx, arr) => (
                      <React.Fragment key={sIdx}>
                        <div className="px-3 py-2 rounded-xl bg-canvas-pure border border-ink-border/80 shadow-xs flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-cobalt bg-cobalt-subtle px-1.5 py-0.5 rounded">
                            0{sIdx + 1}
                          </span>
                          <span className="text-xs font-mono text-ink-primary font-medium">
                            {step}
                          </span>
                        </div>
                        {sIdx < arr.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                </div>

                {/* System Components */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                    <Cpu className="w-3 h-3 text-cobalt" />
                    <span>Core System Modules</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.architectureDetails.components.map((comp, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-canvas-pure border border-ink-border/60 text-ink-secondary flex items-center gap-1"
                      >
                        <Layers className="w-3 h-3 text-ink-muted" />
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Core Features */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-ink-secondary font-semibold">
                Key Engineering Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary p-3 rounded-xl bg-canvas-subtle/60 border border-ink-border/40"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cobalt mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Used */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Tech Stack Used
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-canvas-subtle text-ink-primary border border-ink-border/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Git Repository Link Section */}
            <div className="pt-6 border-t border-ink-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5 min-w-0">
                <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted block">
                  Git Repository
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-mono text-cobalt hover:underline truncate block"
                >
                  {project.githubUrl}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-primary hover:bg-ink-primary/90 text-xs sm:text-sm font-medium text-canvas shadow-card transition-all hover:-translate-y-0.5"
                >
                  <Github className="w-4 h-4" />
                  <span>Open GitHub Repository</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {project.liveUrl && project.liveUrl !== project.githubUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-ink-border bg-canvas hover:bg-canvas-subtle text-xs font-medium text-ink-primary transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  const handleRequestClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    } else {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "closerequest" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={project ? titleId : undefined}
      className="project-review-dialog fixed inset-0 w-screen h-screen max-w-none max-h-none m-0 p-0 border-0 bg-[#050505] overflow-hidden focus:outline-none"
    >
      {project && (
        <ProjectScrollExperience
          key={project.id}
          project={project}
          titleId={titleId}
          onClose={handleRequestClose}
        />
      )}
    </dialog>
  );
}
