"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  Cpu,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { Project, portfolioData } from "@/data/portfolio";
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

type ReviewPhase = "flying" | "popped";

export function ProjectModal({ project, originRect, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<ReviewPhase>("flying");
  const [viewportWidth, setViewportWidth] = useState<number>(1280);

  // Sync dialog open/close state with the native top-layer <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setViewportWidth(window.innerWidth);
      setPhase(prefersReducedMotion ? "popped" : "flying");
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project, prefersReducedMotion]);

  // Handle native cancel (Esc key) and close events cleanly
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

  // Light-dismiss when pointer presses and releases outside the popped-out card
  const pressedOutsideRef = useRef(false);

  const isPointOutsideCard = (clientX: number, clientY: number) => {
    if (!cardRef.current) return false;
    const rect = cardRef.current.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

  const handleDialogPointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    pressedOutsideRef.current = isPointOutsideCard(e.clientX, e.clientY);
  };

  const handleDialogPointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (pressedOutsideRef.current && isPointOutsideCard(e.clientX, e.clientY)) {
      handleRequestClose();
    }
    pressedOutsideRef.current = false;
  };

  // Compute flight delta from the clicked card's viewport position to the top-center stage
  const flightGeometry = useMemo(() => {
    const targetWidth = Math.min(768, Math.max(280, viewportWidth - 32));
    if (!originRect) {
      return {
        dx: 0,
        dy: 220,
        startScale: 0.65,
      };
    }
    const originCenterX = originRect.left + originRect.width / 2;
    const originCenterY = originRect.top + originRect.height / 2;
    const destCenterX = viewportWidth / 2;
    const destCenterY = 148;

    return {
      dx: originCenterX - destCenterX,
      dy: originCenterY - destCenterY,
      startScale: Math.max(0.42, Math.min(0.84, originRect.width / targetWidth)),
    };
  }, [originRect, viewportWidth]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={project ? titleId : undefined}
      onPointerDown={handleDialogPointerDown}
      onPointerUp={handleDialogPointerUp}
      className="project-review-dialog fixed inset-0 w-screen h-screen max-w-none max-h-none m-0 p-0 border-0 overflow-y-auto focus:outline-none"
    >
      {project && (
        <div
          className="min-h-full w-full flex flex-col items-center justify-start pt-6 sm:pt-10 pb-14 px-4 sm:px-6"
          style={{ perspective: "1400px" }}
        >
          {/* STAGE 1: Floating UI previews + Project Title spinning around vertical axis (rotateY) to the top */}
          {phase === "flying" && !prefersReducedMotion && (
            <motion.div
              key={`fly-${project.id}`}
              style={{ transformStyle: "preserve-3d" }}
              initial={{
                x: flightGeometry.dx,
                y: flightGeometry.dy,
                scale: flightGeometry.startScale,
                rotateY: 0,
                opacity: 0.96,
              }}
              animate={{
                x: [flightGeometry.dx, flightGeometry.dx * 0.25, 0],
                y: [flightGeometry.dy, flightGeometry.dy * 0.3 - 28, 0],
                scale: [flightGeometry.startScale, flightGeometry.startScale * 0.94, 0.98],
                rotateY: [0, 180, 360],
                opacity: 1,
              }}
              transition={{
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={() => setPhase("popped")}
              className="relative w-full max-w-3xl will-change-transform"
            >
              {/* Front Face: Floating UI Pictures + Bold Centered Project Title (replacing Aenexz Tech) */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="relative w-full h-[280px] sm:h-[320px] rounded-3xl border border-white/15 bg-[#050508] shadow-float overflow-hidden flex items-center justify-center px-6"
              >
                {/* Floating UI preview cards stacked in depth behind the title */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-56 sm:w-64 h-36 sm:h-40 rounded-2xl overflow-hidden border border-white/15 shadow-2xl -translate-x-16 -translate-y-6 -rotate-6 opacity-70">
                    <ProjectCardVisual project={project} />
                  </div>
                  <div className="w-56 sm:w-64 h-36 sm:h-40 rounded-2xl overflow-hidden border border-white/15 shadow-2xl translate-x-16 translate-y-6 rotate-6 opacity-55">
                    <ProjectCardVisual project={project} />
                  </div>
                </div>

                {/* Soft radial scrim */}
                <div className="absolute inset-0 bg-radial from-black/30 via-black/55 to-black/85" />

                {/* Centered Bold Project Title */}
                <div className="relative z-10 text-center space-y-2 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-white/10 text-sky-300 border border-white/15 backdrop-blur-md">
                    <Sparkles className="w-3 h-3" />
                    {project.category}
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
                    {project.title.split("—")[0].trim()}
                  </h2>
                  <p className="text-xs sm:text-sm font-serif italic text-neutral-300">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Back Face visible mid-spin (90deg to 270deg around vertical Y axis) */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 rounded-3xl border border-dark-border bg-dark-canvas text-white shadow-dark-card overflow-hidden flex items-center justify-between px-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white text-dark-canvas font-bold text-sm flex items-center justify-center">
                    {portfolioData.personal.monogram}
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-dark-muted">
                      Project Dossier
                    </div>
                    <div className="text-base font-semibold text-white">
                      {project.title}
                    </div>
                  </div>
                </div>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: project.accentColor || "#315EFB" }}
                />
              </div>
            </motion.div>
          )}

          {/* STAGE 2: Pops out at top and displays project details + Git repo link at the bottom */}
          {phase === "popped" && (
            <motion.div
              ref={cardRef}
              key={`pop-${project.id}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0.96, scale: 0.88, y: -6 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: [0.88, 1.035, 1], y: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.12 : 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-full max-w-4xl bg-canvas-pure rounded-3xl border border-ink-border shadow-float overflow-hidden will-change-transform"
            >
              {/* Top Accent Strip */}
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: project.accentColor || "#315EFB" }}
              />

              <div className="p-6 sm:p-8 md:p-10">
                {/* Modal Header */}
                <div className="relative space-y-3 pr-12 border-b border-ink-border/60 pb-6">
                  <button
                    type="button"
                    onClick={handleRequestClose}
                    className="absolute top-0 right-0 p-2 rounded-full bg-canvas-subtle hover:bg-canvas-elevated text-ink-secondary hover:text-ink-primary border border-ink-border/60 transition-colors"
                    aria-label="Close project review"
                  >
                    <X className="w-5 h-5" />
                  </button>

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

                  <h1
                    id={titleId}
                    className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-primary"
                  >
                    {project.title}
                  </h1>
                  <p className="text-base sm:text-lg text-ink-secondary font-serif italic">
                    {project.tagline}
                  </p>
                </div>

                {/* Details Reveal */}
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.3,
                    delay: prefersReducedMotion ? 0 : 0.08,
                  }}
                  className="py-6 space-y-7"
                >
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
                      <h2 className="text-xs font-mono uppercase tracking-wider text-rose-700 font-semibold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        Problem Statement
                      </h2>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="space-y-2 p-5 rounded-2xl border border-emerald-200/60 bg-emerald-50/30">
                      <h2 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Engineered Solution
                      </h2>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Role & Contribution */}
                  <div className="p-5 rounded-2xl border border-cobalt/20 bg-cobalt-subtle/40 space-y-1.5">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-cobalt font-semibold">
                      My Engineering Contribution
                    </h2>
                    <p className="text-sm text-ink-primary leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>

                  {/* Architectural Components & Dataflow */}
                  {project.architectureDetails && (
                    <div className="space-y-3 p-5 rounded-2xl border border-ink-border/70 bg-canvas/60">
                      <h2 className="text-xs font-mono uppercase tracking-wider text-ink-secondary font-semibold flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-cobalt" />
                        System Dataflow & Pipeline
                      </h2>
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
                    <h2 className="text-xs font-mono uppercase tracking-wider text-ink-secondary font-semibold">
                      Key Engineering Features
                    </h2>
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
                    <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      Technology Stack
                    </h2>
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
                </motion.div>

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
            </motion.div>
          )}
        </div>
      )}
    </dialog>
  );
}
