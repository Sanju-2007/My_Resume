"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Camera,
  Github,
  Layers,
  Mic,
  Pause,
  Play,
  Target,
} from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";
import { OriginRect, ProjectModal } from "./ProjectModal";

export function ProjectCardVisual({ project }: { project: Project }) {
  if (project.id === "attendify-ai") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0A1335] via-[#132566] to-[#080B1A] p-5 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 20%, rgba(49,94,251,0.75), transparent 50%), radial-gradient(circle at 80% 70%, rgba(56,189,248,0.4), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-sky-200/80">
          <Camera className="w-3.5 h-3.5 text-sky-400" />
          <span>RETINAFACE · INSIGHTFACE 512-D</span>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2.5 my-auto py-4">
          {[
            { label: "Face #01", score: "99.4%" },
            { label: "Face #02", score: "98.7%" },
            { label: "Face #03", score: "99.1%" },
            { label: "Face #04", score: "97.8%" },
            { label: "Face #05", score: "99.5%" },
            { label: "Batch", score: "< 12s" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-sky-400/30 bg-sky-950/55 backdrop-blur-sm p-2.5"
            >
              <div className="text-[10px] font-mono text-sky-300/80">
                {item.label}
              </div>
              <div className="text-sm font-mono font-bold text-white mt-0.5">
                {item.score}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === "optilign-fsoc") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#061D17] via-[#0B2E24] to-[#050B09] p-5 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 45%, rgba(16,185,129,0.5), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-emerald-200/80">
          <Target className="w-3.5 h-3.5 text-emerald-400" />
          <span>FSOC PAT · FSM CLOSED-LOOP</span>
        </div>

        <div className="relative z-10 flex items-center justify-center my-auto py-4">
          <div className="relative w-32 h-32 rounded-full border border-dashed border-emerald-400/45 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-emerald-400/55 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border border-emerald-300/80 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.95)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "sony-presence") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#16123B] via-[#221B5B] to-[#0A0918] p-5 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 30%, rgba(99,102,241,0.55), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-indigo-200/85">
          <Mic className="w-3.5 h-3.5 text-indigo-400" />
          <span>LIVEKIT WEBRTC · PLAYBACK SYNC</span>
        </div>

        <div className="relative z-10 flex items-end gap-2 h-28 px-2 my-auto">
          {[35, 72, 50, 94, 65, 86, 44, 78, 96, 58, 84, 48, 70, 42].map(
            (h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-gradient-to-t from-indigo-500 via-violet-400 to-sky-300 opacity-85"
                style={{ height: `${h}%` }}
              />
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2A0B18] via-[#3A1023] to-[#0D060A] p-5 flex flex-col justify-between">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 35%, rgba(225,29,72,0.5), transparent 55%)",
        }}
      />
      <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-rose-200/85">
        <BrainCircuit className="w-3.5 h-3.5 text-rose-400" />
        <span>EPISODIC AI MEMORY · RAG</span>
      </div>

      <div className="relative z-10 space-y-2.5 my-auto py-2">
        {[
          { tier: "01 // Session Tier", desc: "Sliding Working Context" },
          { tier: "02 // Episodic Vector", desc: "Dense Semantic Recall" },
          { tier: "03 // Consolidated RAG", desc: "Long-Term Continuity" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-rose-400/25 bg-rose-950/50 px-3.5 py-2.5 flex items-center justify-between"
          >
            <span className="text-[11px] font-mono text-rose-300">
              {item.tier}
            </span>
            <span className="text-xs text-white/90 font-medium">
              {item.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const { projects } = portfolioData;
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveringDeck, setIsHoveringDeck] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const total = projects.length;

  useEffect(() => {
    const updateViewport = () => {
      setIsCompactViewport(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Continuous loop cycling through project cards (pauses on hover, modal open, or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || isPaused || isHoveringDeck || selectedProject) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isHoveringDeck, selectedProject, total]);

  const handleReviewProject = (
    project: Project,
    cardElement: HTMLElement | null
  ) => {
    if (cardElement) {
      const rect = cardElement.getBoundingClientRect();
      setOriginRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      });
    } else {
      setOriginRect(null);
    }
    setSelectedProject(project);
  };

  const getCircularOffset = (index: number) => {
    let offset = (((index - activeIndex) % total) + total) % total;
    if (offset > total / 2) {
      offset -= total;
    }
    return offset;
  };

  return (
    <section
      id="work"
      className="relative bg-[#050505] text-white py-24 sm:py-32 px-6 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(49,94,251,0.18),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Editorial Header (matching reference screenshot) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-400 font-semibold block">
              01 // Selected Work
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Engineering{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cobalt to-sky-400">
                featured projects.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + total) % total)
              }
              aria-label="Previous project"
              className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play project loop" : "Pause project loop"}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-mono text-neutral-200 transition-colors"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
              aria-label="Next project"
              className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Overlapping Fanned Loop Carousel */}
        <div
          onMouseEnter={() => setIsHoveringDeck(true)}
          onMouseLeave={() => setIsHoveringDeck(false)}
          className="relative h-[470px] sm:h-[510px] w-full flex items-center justify-center"
          style={{ perspective: "1400px" }}
        >
          {projects.map((project, index) => {
            const offset = getCircularOffset(index);
            const isCenter = offset === 0;
            const isSelected = selectedProject?.id === project.id;

            const xShift = isCompactViewport ? offset * 105 : offset * 235;
            const scaleVal =
              offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.86 : 0.72;
            const rotateYVal =
              offset === 0 ? 0 : offset === -1 ? 16 : offset === 1 ? -16 : 0;
            const yShift = offset === 0 ? 0 : Math.abs(offset) === 1 ? 14 : 26;
            const opacityVal =
              offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.72 : 0.28;
            const zIndexVal =
              offset === 0 ? 30 : Math.abs(offset) === 1 ? 20 : 10;

            return (
              <motion.div
                key={project.id}
                animate={
                  prefersReducedMotion
                    ? {
                        x: xShift,
                        scale: scaleVal,
                        opacity: opacityVal,
                      }
                    : {
                        x: offset === 2 ? 0 : xShift,
                        y: yShift,
                        scale: scaleVal,
                        rotateY: rotateYVal,
                        opacity: isSelected ? 0.25 : opacityVal,
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 26,
                  mass: 0.7,
                }}
                style={{
                  zIndex: zIndexVal,
                  transformStyle: "preserve-3d",
                }}
                className="absolute w-[290px] sm:w-[400px] lg:w-[430px] h-[420px] sm:h-[450px] will-change-transform"
              >
                <article
                  aria-labelledby={`project-title-${project.id}`}
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest("a")) return;
                    if (isCenter) {
                      handleReviewProject(project, e.currentTarget);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                  className={`group relative h-full w-full rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer select-none ${
                    isCenter
                      ? "border-indigo-400/50 shadow-[0_25px_70px_-15px_rgba(49,94,251,0.45)]"
                      : "border-white/15 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] hover:border-white/30"
                  }`}
                >
                  {/* Full-bleed UI Preview Layer (upper 60% focus) */}
                  <div className="absolute inset-x-0 top-0 h-[62%]">
                    <ProjectCardVisual project={project} />
                  </div>

                  {/* Dark Gradient Scrim for Crisp Editorial Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060A] via-[#06060A]/90 via-45% to-transparent" />

                  {/* Top-Right Counter Pill (01 / 04) */}
                  <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-mono text-neutral-300">
                    0{index + 1} / 0{total}
                  </div>

                  {/* Bottom Card Content */}
                  <div className="relative z-20 h-full flex flex-col justify-end p-6 sm:p-7 space-y-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-300">
                        <Layers className="w-3.5 h-3.5" />
                        <span>{project.category}</span>
                      </div>
                      <h3
                        id={`project-title-${project.id}`}
                        className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug"
                      >
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Bottom Metrics + Action Row */}
                    <div className="pt-3 border-t border-white/15 flex items-end justify-between gap-3">
                      <div className="flex items-center gap-5">
                        {project.metrics?.slice(0, 2).map((m, mIdx) => (
                          <div key={mIdx}>
                            <div className="text-[10px] font-mono uppercase text-neutral-400">
                              {m.label}
                            </div>
                            <div className="text-xs sm:text-sm font-semibold font-mono text-white">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} Git Repository`}
                          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            const card = e.currentTarget.closest("article");
                            if (isCenter) {
                              handleReviewProject(project, card);
                            } else {
                              setActiveIndex(index);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cobalt hover:bg-cobalt-hover text-white text-xs font-semibold transition-colors shadow-lg"
                        >
                          <span>{isCenter ? "Explore" : "Focus"}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Pagination Dots (matching reference screenshot) */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {projects.map((project, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${project.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-8 bg-cobalt"
                    : "w-2 bg-white/25 hover:bg-white/45"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Click-to-Review: Floating UI Collage + Project Title -> Vertical Spin -> Pop-out Details */}
      <ProjectModal
        project={selectedProject}
        originRect={originRect}
        onClose={() => {
          setSelectedProject(null);
          setOriginRect(null);
        }}
      />
    </section>
  );
}
