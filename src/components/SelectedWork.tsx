"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Camera,
  Eye,
  Github,
  Layers,
  Mic,
  Target,
} from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";
import { OriginRect, ProjectModal } from "./ProjectModal";

function ProjectVisualPreview({ project }: { project: Project }) {
  if (project.id === "attendify-ai") {
    return (
      <div className="relative h-40 sm:h-48 w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0B1437] via-[#13266B] to-[#090D1F] p-4 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, rgba(49,94,251,0.7), transparent 45%), radial-gradient(circle at 80% 75%, rgba(56,189,248,0.45), transparent 50%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-sky-200/90">
          <span className="flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-sky-400" />
            RETINAFACE · INSIGHTFACE 512-D
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            &lt; 12s BATCH
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-4 gap-2">
          {["99.4%", "98.7%", "99.1%", "99.5%"].map((conf, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-sky-400/40 bg-sky-950/50 backdrop-blur-sm p-2 text-center"
            >
              <div className="text-[10px] font-mono text-sky-300">ID #{idx + 1}</div>
              <div className="text-xs font-mono font-bold text-white">{conf}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === "optilign-fsoc") {
    return (
      <div className="relative h-40 sm:h-48 w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#061D17] via-[#0B2E24] to-[#050B09] p-4 flex flex-col justify-between">
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-emerald-200/90">
          <span className="flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-emerald-400" />
            FSM OPTICAL TRACKING LOOP
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            18–22 nrad
          </span>
        </div>

        <div className="relative z-10 flex-1 flex items-center justify-center my-1">
          <div className="relative w-24 h-24 rounded-full border border-dashed border-emerald-400/40 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border border-emerald-400/60 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]" />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-emerald-300/80">
          <span>LOCK AVAILABILITY: 100%</span>
          <span>337 TESTS PASSED</span>
        </div>
      </div>
    );
  }

  if (project.id === "sony-presence") {
    return (
      <div className="relative h-40 sm:h-48 w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#16123B] via-[#221B5B] to-[#0A0918] p-4 flex flex-col justify-between">
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-indigo-200/90">
          <span className="flex items-center gap-1.5">
            <Mic className="w-3.5 h-3.5 text-indigo-400" />
            LIVEKIT WEBRTC · PLAYBACK SYNC
          </span>
          <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
            &lt; 150 ms DRIFT
          </span>
        </div>

        <div className="relative z-10 flex items-end gap-1.5 h-16 px-2">
          {[35, 70, 50, 92, 65, 85, 45, 78, 95, 60, 82, 48, 72, 40].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-full bg-gradient-to-t from-indigo-500 to-violet-300 opacity-85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-indigo-300/80">
          <span>VOICE DUCKING: 40% @ 150ms</span>
          <span>0 BYTES RELAY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-40 sm:h-48 w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#2A0B18] via-[#3A1023] to-[#11060B] p-4 flex flex-col justify-between">
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-rose-200/90">
        <span className="flex items-center gap-1.5">
          <BrainCircuit className="w-3.5 h-3.5 text-rose-400" />
          EPISODIC AI MEMORY · RAG
        </span>
        <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30">
          ACTIVE R&amp;D
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2">
        {["Session Tier", "Episodic Vector", "Consolidated"].map((tier, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-rose-400/30 bg-rose-950/50 p-2.5 text-center"
          >
            <div className="text-[10px] font-mono text-rose-300">0{idx + 1}</div>
            <div className="text-[11px] font-medium text-white truncate">{tier}</div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-rose-300/80">
        <span>CONTEXTUAL RETRIEVAL</span>
        <span>LONG-TERM CONTINUITY</span>
      </div>
    </div>
  );
}

interface ScrollProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isActive: boolean;
  isSelected: boolean;
  onReview: (project: Project, cardElement: HTMLElement | null) => void;
}

function ScrollProjectCard({
  project,
  index,
  total,
  progress,
  isActive,
  isSelected,
  onReview,
}: ScrollProjectCardProps) {
  const step = total > 1 ? 1 / (total - 1) : 1;
  const center = index * step;

  // Distance in "slots" relative to the active scroll position:
  // +1 = one slot behind in the stack, 0 = front & center, -1 = already scrolled past
  const slotOffset = useTransform(progress, (p) => (center - p) / step);

  const scale = useTransform(
    slotOffset,
    [-1, -0.35, 0, 1, 2, 3],
    [1.16, 1.06, 1, 0.78, 0.58, 0.42]
  );

  const y = useTransform(
    slotOffset,
    [-1, 0, 1, 2, 3],
    [-70, 0, 68, 122, 166]
  );

  const opacity = useTransform(
    slotOffset,
    [-0.75, -0.25, 0, 1, 2, 3],
    [0, 0.9, 1, 0.58, 0.34, 0.16]
  );

  const zIndex = total - index;

  return (
    <motion.div
      style={{
        scale,
        y,
        opacity,
        zIndex,
        transformOrigin: "center center",
      }}
      className={`absolute w-full max-w-2xl px-2 sm:px-0 will-change-transform ${
        isActive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <article
        aria-labelledby={`project-title-${project.id}`}
        onClick={(e) => {
          if (!isActive) return;
          const target = e.target as HTMLElement;
          if (target.closest("a") || target.closest("button")) return;
          onReview(project, e.currentTarget);
        }}
        className={`group rounded-3xl border bg-[#121214]/95 backdrop-blur-md text-white overflow-hidden transition-all duration-300 ${
          isActive
            ? "cursor-pointer border-white/20 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)]"
            : "border-white/10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)]"
        } ${isSelected ? "opacity-30 scale-[0.97]" : ""}`}
      >
        {/* Top Accent Strip */}
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: project.accentColor || "#315EFB" }}
        />

        <div className="p-5 sm:p-7 space-y-5">
          {/* Header Meta */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-neutral-400">
                0{index + 1}
              </span>
              {project.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/10 text-sky-300 border border-white/15">
                  {project.badge}
                </span>
              )}
            </div>
            <span className="text-xs font-mono text-neutral-400">
              {project.year}
            </span>
          </div>

          {/* Visual Preview */}
          <ProjectVisualPreview project={project} />

          {/* Title & Tagline */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-cobalt" />
              <span>{project.category}</span>
            </div>
            <h3
              id={`project-title-${project.id}`}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors"
            >
              {project.title}
            </h3>
            <p className="text-sm sm:text-base font-serif italic text-neutral-300 leading-snug">
              {project.tagline}
            </p>
          </div>

          {/* Key Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2.5">
              {project.metrics.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10"
                >
                  <div className="text-[10px] font-mono uppercase text-neutral-400 truncate">
                    {m.label}
                  </div>
                  <div className="text-sm sm:text-base font-bold font-mono text-white mt-0.5 truncate">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Action Row: Review Project + Git Repo Link */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={(e) => {
                const card = e.currentTarget.closest("article");
                onReview(project, card);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-neutral-950 hover:bg-sky-100 text-xs font-semibold transition-colors shadow-sm"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Review Project</span>
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors py-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Git Repo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export function SelectedWork() {
  const { projects } = portfolioData;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const total = projects.length;
    if (total <= 1) return;
    const idx = Math.min(
      total - 1,
      Math.max(0, Math.round(latest * (total - 1)))
    );
    setActiveIndex(idx);
  });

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

  const scrollToProject = (idx: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const targetProgress = projects.length > 1 ? idx / (projects.length - 1) : 0;
    window.scrollTo({
      top: sectionTop + scrollableDistance * targetProgress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  // Keyboard support for navigating projects when section is focused
  useEffect(() => {
    if (prefersReducedMotion) return;
    // Keep activeIndex bounded if projects change
    setActiveIndex((prev) => Math.min(prev, projects.length - 1));
  }, [projects.length, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <section
        id="work"
        className="bg-[#050505] text-white py-24 px-6 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="border-b border-white/10 pb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-cobalt font-semibold">
              01 // Portfolio Showcase
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2">
              Selected Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="rounded-3xl border border-white/15 bg-[#121214] p-6 space-y-4"
              >
                <ProjectVisualPreview project={project} />
                <div className="text-xs font-mono text-neutral-400">
                  0{index + 1} · {project.category}
                </div>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-sm text-neutral-300 font-serif italic">
                  {project.tagline}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={(e) =>
                      handleReviewProject(
                        project,
                        e.currentTarget.closest("article")
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-950 text-xs font-semibold"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Review Project</span>
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-neutral-300 hover:text-white"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Git Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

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

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#050505] text-white h-[360vh]"
    >
      {/* Sticky Full-Viewport 3D Depth Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-6 sm:px-8 lg:px-12 pt-20 pb-8">
        {/* Subtle Radial Ambient Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(49,94,251,0.14),transparent_60%)]" />

        {/* Top Header Row */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
              01 // Selected Work
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Scroll to Rise Through Projects
            </h2>
          </div>

          <div className="text-xs font-mono text-neutral-400">
            0{activeIndex + 1} / 0{projects.length} · Click active card to spin &amp; review
          </div>
        </div>

        {/* Center Depth Stack Stage */}
        <div className="relative z-10 flex-1 w-full max-w-5xl mx-auto flex items-center justify-center">
          {projects.map((project, index) => (
            <ScrollProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              progress={smoothProgress}
              isActive={activeIndex === index}
              isSelected={selectedProject?.id === project.id}
              onReview={handleReviewProject}
            />
          ))}
        </div>

        {/* Bottom Project Selector Pills */}
        <div className="relative z-20 max-w-4xl w-full mx-auto flex flex-wrap items-center justify-center gap-2">
          {projects.map((project, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToProject(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                  isCurrent
                    ? "bg-white text-neutral-950 border-white font-semibold shadow-sm"
                    : "bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                0{idx + 1} · {project.title.split("—")[0].trim()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pop-Out Vertical-Axis Spin Review Dialog */}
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
