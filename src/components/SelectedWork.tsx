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
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Camera,
  Github,
  Layers,
  MapPin,
  Mic,
  Shield,
  Sparkles,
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

  if (project.id === "sentinelsight-cctv") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#071A26] via-[#0C2C40] to-[#050A0E] p-5 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(14,165,233,0.5), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-sky-200/85">
          <Shield className="w-3.5 h-3.5 text-sky-400" />
          <span>RT-DETRv2 · BYTETRACK ANONYMOUS</span>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-2.5 my-auto py-3">
          {[
            { id: "Person #101", status: "Zone A · Normal" },
            { id: "Person #102", status: "Dwell · Flagged" },
            { id: "Privacy Mode", status: "Faces Blurred" },
            { id: "Audit Log", status: "RBAC + JWT" },
          ].map((box, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-sky-400/30 bg-sky-950/50 p-2.5"
            >
              <div className="text-[10px] font-mono text-sky-300">{box.id}</div>
              <div className="text-xs font-mono font-bold text-white mt-0.5">
                {box.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === "bubble-prixy") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#1B1035] via-[#2C1654] to-[#0B0714] p-5 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 45%, rgba(139,92,246,0.55), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-violet-200/85">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>PRIXY EVENTBUS · VOICE AI</span>
        </div>

        <div className="relative z-10 flex items-center justify-center my-auto py-3">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-sky-400 p-[2px] shadow-[0_0_32px_rgba(139,92,246,0.65)]">
            <div className="w-full h-full rounded-full bg-[#130B24] flex items-center justify-center text-[11px] font-mono text-violet-200">
              GPT-4o
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "aura-mine") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#062220] via-[#0A3531] to-[#040E0D] p-5 flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 65% 35%, rgba(20,184,166,0.5), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[11px] font-mono text-teal-200/85">
          <MapPin className="w-3.5 h-3.5 text-teal-400" />
          <span>PER-VIEWER FEED · SWIFT &amp; KOTLIN</span>
        </div>

        <div className="relative z-10 space-y-2 my-auto py-2">
          {[
            { label: "iOS CoreLocation", val: "Background Active" },
            { label: "Android Fused GPS", val: "Foreground Svc" },
            { label: "Firestore Rules", val: "Blocked Isolated" },
          ].map((row, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-teal-400/25 bg-teal-950/50 px-3 py-2 flex items-center justify-between text-xs font-mono"
            >
              <span className="text-teal-300">{row.label}</span>
              <span className="text-white font-semibold">{row.val}</span>
            </div>
          ))}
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

interface PinnedProjectCardProps {
  project: Project;
  index: number;
  total: number;
  activeIndex: number;
  progress: MotionValue<number>;
  isCompactViewport: boolean;
  isSelected: boolean;
  onFocusCard: (index: number) => void;
  onReviewProject: (project: Project, cardElement: HTMLElement | null) => void;
}

function PinnedProjectCard({
  project,
  index,
  total,
  activeIndex,
  progress,
  isCompactViewport,
  isSelected,
  onFocusCard,
  onReviewProject,
}: PinnedProjectCardProps) {
  const step = total > 1 ? 1 / (total - 1) : 1;
  const center = index * step;

  // Linear signed slot offset: negative = already viewed (left), 0 = active center, positive = upcoming (right)
  const slotOffset = useTransform(progress, (p) => (center - p) / step);

  const xSpread = isCompactViewport ? 105 : 235;
  const xFar = isCompactViewport ? 180 : 390;

  const x = useTransform(
    slotOffset,
    [-2, -1, 0, 1, 2],
    [-xFar, -xSpread, 0, xSpread, xFar]
  );

  const y = useTransform(slotOffset, [-2, -1, 0, 1, 2], [26, 14, 0, 14, 26]);
  const scale = useTransform(
    slotOffset,
    [-2, -1, 0, 1, 2],
    [0.72, 0.86, 1, 0.86, 0.72]
  );
  const rotateY = useTransform(
    slotOffset,
    [-2, -1, 0, 1, 2],
    [22, 16, 0, -16, -22]
  );
  const opacity = useTransform(
    slotOffset,
    [-3, -2, -1, 0, 1, 2, 3],
    [0, 0.28, 0.72, 1, 0.72, 0.28, 0]
  );

  const isCenter = activeIndex === index;
  const distance = Math.abs(activeIndex - index);
  const zIndex = isCenter ? 30 : distance === 1 ? 20 : 10;

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        rotateY,
        opacity: isSelected ? 0.25 : opacity,
        zIndex,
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
            onReviewProject(project, e.currentTarget);
          } else {
            onFocusCard(index);
          }
        }}
        className={`group relative h-full w-full rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer select-none ${
          isCenter
            ? "border-indigo-400/50 shadow-[0_25px_70px_-15px_rgba(49,94,251,0.45)]"
            : "border-white/15 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] hover:border-white/30"
        }`}
      >
        {/* Full-bleed UI Preview Layer (upper 62% focus) */}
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
                    onReviewProject(project, card);
                  } else {
                    onFocusCard(index);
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
}

export function SelectedWork() {
  const { projects } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (total <= 1) return;
    const idx = Math.min(
      total - 1,
      Math.max(0, Math.round(latest * (total - 1)))
    );
    setActiveIndex(idx);
  });

  const scrollToProject = (idx: number) => {
    const clampedIdx = Math.min(total - 1, Math.max(0, idx));
    if (!sectionRef.current || prefersReducedMotion) {
      setActiveIndex(clampedIdx);
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight;
    const targetProgress = total > 1 ? clampedIdx / (total - 1) : 0;
    window.scrollTo({
      top: sectionTop + scrollableDistance * targetProgress,
      behavior: "smooth",
    });
  };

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

  if (prefersReducedMotion) {
    return (
      <section
        id="work"
        className="relative bg-[#050505] text-white py-24 px-6 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-400 font-semibold block">
              01 // Selected Work
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Engineering{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cobalt to-sky-400">
                featured projects.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0A0A0F] p-6 space-y-4"
              >
                <div className="h-44 rounded-2xl overflow-hidden">
                  <ProjectCardVisual project={project} />
                </div>
                <div className="text-xs font-mono text-indigo-300">
                  0{index + 1} · {project.category}
                </div>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-sm text-neutral-300">{project.tagline}</p>
                <div className="flex items-center justify-between pt-3 border-t border-white/15">
                  <button
                    type="button"
                    onClick={(e) =>
                      handleReviewProject(
                        project,
                        e.currentTarget.closest("article")
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cobalt text-white text-xs font-semibold"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-neutral-300 hover:text-white"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Git Repo</span>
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
      className="relative bg-[#050505] text-white h-[540vh]"
    >
      {/* Sticky Pinned Stage: stays on Selected Work while scrolling through all projects 01 -> 04 */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-6 sm:px-8 lg:px-12 pt-20 pb-8">
        {/* Subtle Ambient Radial Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(49,94,251,0.18),transparent_60%)]" />

        {/* Top Editorial Header */}
        <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-400 font-semibold block">
              01 // Selected Work
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Engineering{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cobalt to-sky-400">
                featured projects.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-mono text-neutral-400">
            {activeIndex < total - 1
              ? `Project 0${activeIndex + 1} of 0${total} · Keep scrolling to view all projects`
              : `Project 0${total} of 0${total} · Scroll down to continue`}
          </p>
        </div>

        {/* 3D Overlapping Linear Card Stage (No Cycle — 01 through 04) */}
        <div
          className="relative z-10 flex-1 w-full max-w-7xl mx-auto flex items-center justify-center"
          style={{ perspective: "1400px" }}
        >
          {projects.map((project, index) => (
            <PinnedProjectCard
              key={project.id}
              project={project}
              index={index}
              total={total}
              activeIndex={activeIndex}
              progress={smoothProgress}
              isCompactViewport={isCompactViewport}
              isSelected={selectedProject?.id === project.id}
              onFocusCard={scrollToProject}
              onReviewProject={handleReviewProject}
            />
          ))}
        </div>

        {/* Bottom Controls: Arrows on either side of the Pagination Dots */}
        <div className="relative z-20 flex items-center justify-center gap-5">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => scrollToProject(activeIndex - 1)}
            aria-label="Previous project"
            className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:pointer-events-none text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-2">
            {projects.map((project, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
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

          <button
            type="button"
            disabled={activeIndex === total - 1}
            onClick={() => scrollToProject(activeIndex + 1)}
            aria-label="Next project"
            className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:pointer-events-none text-white transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Click-to-Review: Aenexz Tech Scroll-Driven Project Details */}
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
