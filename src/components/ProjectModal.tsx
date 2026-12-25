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
  ArrowDown,
  Sparkles,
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
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  // Centered title stays in the middle longer, scaling smoothly before clearing for details
  const titleScale = useTransform(smoothProgress, [0, 0.65, 0.92], [1, 1.16, 1.32]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.75, 0.95], [1, 1, 0]);
  const titleY = useTransform(smoothProgress, [0, 0.92], [0, -32]);

  // Scroll hint fades out once user starts scrolling
  const hintOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

  // Staggered floating UI preview windows: varied sizes, asymmetric positions, and sequential timing
  // Window 1 (Large, upper-left): starts visible, rises & exits early
  const card1X = useTransform(smoothProgress, [0, 0.56], [-135, -450]);
  const card1Y = useTransform(smoothProgress, [0, 0.56], [-70, -230]);
  const card1Scale = useTransform(smoothProgress, [0, 0.18, 0.42, 0.56], [0.72, 0.96, 1.2, 1.42]);
  const card1Opacity = useTransform(smoothProgress, [0, 0.15, 0.42, 0.56], [0.82, 1, 0.95, 0]);

  // Window 2 (Compact, lower-right): emerges second
  const card2X = useTransform(smoothProgress, [0.14, 0.72], [165, 480]);
  const card2Y = useTransform(smoothProgress, [0.14, 0.72], [95, 250]);
  const card2Scale = useTransform(smoothProgress, [0.14, 0.32, 0.56, 0.72], [0.42, 0.88, 1.16, 1.38]);
  const card2Opacity = useTransform(smoothProgress, [0.14, 0.28, 0.56, 0.72], [0, 0.95, 0.95, 0]);

  // Window 3 (Medium-wide, upper-right): emerges third
  const card3X = useTransform(smoothProgress, [0.28, 0.86], [90, 385]);
  const card3Y = useTransform(smoothProgress, [0.28, 0.86], [-110, -265]);
  const card3Scale = useTransform(smoothProgress, [0.28, 0.48, 0.72, 0.86], [0.4, 0.9, 1.18, 1.4]);
  const card3Opacity = useTransform(smoothProgress, [0.28, 0.44, 0.72, 0.86], [0, 0.95, 0.95, 0]);

  // Window 4 (Tall-medium, lower-left): emerges fourth
  const card4X = useTransform(smoothProgress, [0.44, 0.98], [-155, -455]);
  const card4Y = useTransform(smoothProgress, [0.44, 0.98], [55, 215]);
  const card4Scale = useTransform(smoothProgress, [0.44, 0.64, 0.84, 0.98], [0.38, 0.92, 1.2, 1.42]);
  const card4Opacity = useTransform(smoothProgress, [0.44, 0.6, 0.84, 0.98], [0, 0.95, 0.95, 0]);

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
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-mono text-neutral-300">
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
          className="pointer-events-auto p-2.5 rounded-full bg-black/70 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md transition-colors"
          aria-label="Close project review"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* STAGE 1: Aenexz Tech Style — Extended scroll runway with staggered floating UI windows */}
      {!prefersReducedMotion && (
        <div ref={stageRef} className="relative h-[280vh] -mt-16">
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-6">
            {/* Ambient Spotlight */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${project.accentColor || "#315EFB"}44, transparent 62%)`,
              }}
            />

            {/* Floating UI Preview 1 (Large, Upper-Left) */}
            <motion.div
              style={{
                x: card1X,
                y: card1Y,
                scale: card1Scale,
                opacity: card1Opacity,
              }}
              className="pointer-events-none absolute w-60 sm:w-80 h-40 sm:h-48 rounded-2xl overflow-hidden border border-white/15 shadow-2xl will-change-transform"
            >
              <ProjectCardVisual project={project} />
            </motion.div>

            {/* Floating UI Preview 2 (Compact, Lower-Right) */}
            <motion.div
              style={{
                x: card2X,
                y: card2Y,
                scale: card2Scale,
                opacity: card2Opacity,
              }}
              className="pointer-events-none absolute w-44 sm:w-52 h-28 sm:h-32 rounded-2xl overflow-hidden border border-white/15 shadow-2xl will-change-transform"
            >
              <ProjectCardVisual project={project} />
            </motion.div>

            {/* Floating UI Preview 3 (Medium-Wide, Upper-Right) */}
            <motion.div
              style={{
                x: card3X,
                y: card3Y,
                scale: card3Scale,
                opacity: card3Opacity,
              }}
              className="pointer-events-none absolute w-52 sm:w-72 h-32 sm:h-36 rounded-2xl overflow-hidden border border-white/15 bg-[#111116]/90 p-4 shadow-2xl will-change-transform"
            >
              <div className="text-[10px] font-mono uppercase text-indigo-300 mb-2">
                System Pipeline
              </div>
              <div className="text-xs font-mono text-neutral-300 leading-relaxed line-clamp-4">
                {project.architectureDetails?.flowDescription || project.solution}
              </div>
            </motion.div>

            {/* Floating UI Preview 4 (Tall-Medium, Lower-Left) */}
            <motion.div
              style={{
                x: card4X,
                y: card4Y,
                scale: card4Scale,
                opacity: card4Opacity,
              }}
              className="pointer-events-none absolute w-48 sm:w-60 h-36 sm:h-44 rounded-2xl overflow-hidden border border-white/15 bg-[#111116]/90 p-4 shadow-2xl will-change-transform"
            >
              <div className="text-[10px] font-mono uppercase text-sky-300 mb-2">
                Key Metrics
              </div>
              <div className="space-y-1.5">
                {project.metrics?.slice(0, 3).map((m, idx) => (
                  <div key={idx} className="flex justify-between text-xs font-mono">
                    <span className="text-neutral-400">{m.label}</span>
                    <span className="text-white font-bold">{m.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Radial Dark Contrast Vignette behind Centered Title */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,5,0.65)_0%,rgba(5,5,5,0.25)_45%,rgba(5,5,5,0.85)_100%)]" />

            {/* Centered Project Title (replaces "Aenexz Tech" right in the middle) */}
            <motion.div
              style={{
                scale: titleScale,
                opacity: titleOpacity,
                y: titleY,
              }}
              className="relative z-20 text-center max-w-3xl space-y-4 will-change-transform"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-sky-300 border border-white/15 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </div>

              <h1
                id={titleId}
                className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]"
              >
                {project.title.split("—")[0].trim()}
              </h1>

              <p className="text-base sm:text-xl font-serif italic text-neutral-200 max-w-xl mx-auto">
                {project.tagline}
              </p>
            </motion.div>

            {/* Bottom Scroll Prompt */}
            <motion.button
              type="button"
              onClick={scrollToDetails}
              style={{ opacity: hintOpacity }}
              className="absolute bottom-8 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-neutral-200 backdrop-blur-md transition-colors"
            >
              <span>Scroll to open details</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </motion.button>
          </div>
        </div>
      )}

      {/* STAGE 2: Full Project Details & Bottom Git Repo Link */}
      <div
        ref={detailsRef}
        className={`relative z-30 max-w-4xl mx-auto px-4 sm:px-6 pb-20 ${
          prefersReducedMotion ? "pt-6" : "-mt-24"
        }`}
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

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 p-5 rounded-2xl border border-rose-200/60 bg-rose-50/30">
                <h3 className="text-xs font-mono uppercase tracking-wider text-rose-700 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  Problem Statement
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="space-y-2 p-5 rounded-2xl border border-emerald-200/60 bg-emerald-50/30">
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Engineered Solution
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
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

            {/* Architectural Components & Dataflow */}
            {project.architectureDetails && (
              <div className="space-y-3 p-5 rounded-2xl border border-ink-border/70 bg-canvas/60">
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-secondary font-semibold flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cobalt" />
                  System Dataflow & Pipeline
                </h3>
                <div className="p-3 bg-canvas-pure rounded-xl border border-ink-border/60 text-xs font-mono text-ink-primary overflow-x-auto">
                  <code>{project.architectureDetails.flowDescription}</code>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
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

            {/* Tech Stack */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Technology Stack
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
