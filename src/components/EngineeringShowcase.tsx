"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Layers,
  Zap,
  MoveHorizontal,
  Code,
  Terminal,
  Server,
  Database,
  Wrench,
  BookOpen,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { InteractiveTilt } from "./InteractiveTilt";

export function EngineeringShowcase() {
  const { skills } = portfolioData;

  // Slider state for Foundations vs Applied Stack (percentage from 0 to 100)
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Active skill domain index (0 to 5) in Skills Explorer
  const [activeDomainIndex, setActiveDomainIndex] = useState<number>(0);

  // Active domain illuminated in Skill Constellation
  const [constellationIndex, setConstellationIndex] = useState<number>(0);

  // Active view mode: "explorer" | "comparison" | "matrix"
  const [viewMode, setViewMode] = useState<"explorer" | "comparison" | "matrix">("explorer");

  // Mouse position for interactive node grid spotlight
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handlePointerDown = () => setIsDragging(true);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;

    if (isDragging) {
      setSliderPos(percent);
    }

    setMousePos({
      x: (x / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  useEffect(() => {
    const handleGlobalUp = () => setIsDragging(false);
    window.addEventListener("pointerup", handleGlobalUp);
    return () => window.removeEventListener("pointerup", handleGlobalUp);
  }, []);

  const domainIcons: Record<string, React.ReactNode> = {
    "01": <Code className="w-4 h-4 text-sky-400" />,
    "02": <Terminal className="w-4 h-4 text-indigo-400" />,
    "03": <Database className="w-4 h-4 text-cyan-400" />,
    "04": <Wrench className="w-4 h-4 text-amber-400" />,
    "05": <BookOpen className="w-4 h-4 text-violet-400" />,
    "06": <Server className="w-4 h-4 text-emerald-400" />,
  };

  const activeCategory = skills[activeDomainIndex] || skills[0];

  return (
    <section
      id="skills"
      className="relative bg-[#050505] text-white py-28 sm:py-36 px-6 sm:px-8 lg:px-12 overflow-hidden border-y border-neutral-900"
    >
      {/* Ambient Specular Back-Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-b from-cobalt/20 via-indigo-600/10 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Editorial Headline & Mission Statement */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            Engineering Skills.
          </h2>

          <p className="text-xl sm:text-2xl font-serif italic text-neutral-400 font-normal leading-relaxed">
            Structured technical capabilities built through real projects and CS fundamentals.
          </p>

          {/* Interactive Mode Toggle Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-5">
            <button
              type="button"
              onClick={() => setViewMode("explorer")}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all flex items-center gap-2 ${
                viewMode === "explorer"
                  ? "bg-white text-black font-bold shadow-lg"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Skills Explorer (01–06)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("comparison")}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all flex items-center gap-2 ${
                viewMode === "comparison"
                  ? "bg-white text-black font-bold shadow-lg"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
              }`}
            >
              <MoveHorizontal className="w-3.5 h-3.5" />
              <span>Foundations vs Applied</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all flex items-center gap-2 ${
                viewMode === "matrix"
                  ? "bg-white text-black font-bold shadow-lg"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Skill Constellation</span>
            </button>
          </div>
        </div>

        {/* ==============================================================
            INTERACTIVE SKILLS CONSOLE WORKBENCH
           ============================================================== */}
        <InteractiveTilt maxTilt={2.5} glareOpacity={0.14} className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl bg-neutral-950 border border-neutral-800 shadow-2xl overflow-hidden ring-1 ring-white/10">
            {/* Console Control Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-neutral-900/80 border-b border-neutral-800/90 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-neutral-300 font-medium hidden sm:inline">
                  sanjay.dev // skills.manifest
                </span>
              </div>

              <div className="flex items-center gap-3 text-neutral-400 text-[11px]">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  6 DOMAINS · {skills.reduce((acc, c) => acc + c.skills.length, 0)} SKILLS
                </span>
              </div>
            </div>

            {/* Interactive Workbench Viewport */}
            <div
              ref={containerRef}
              onPointerMove={handlePointerMove}
              onMouseLeave={() => setIsDragging(false)}
              className="relative w-full min-h-[440px] sm:min-h-[490px] bg-[#07080C] overflow-hidden select-none"
            >
              {/* --------------------------------------------------------
                  VIEW 1: INTERACTIVE SKILLS EXPLORER (01–06)
                 -------------------------------------------------------- */}
              {viewMode === "explorer" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[440px] sm:min-h-[490px]">
                  {/* Left Domain Selector Sidebar (4 cols) */}
                  <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-neutral-800/80 bg-neutral-950/80 p-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
                    <div className="hidden lg:block text-[10px] font-mono uppercase tracking-widest text-neutral-500 px-2 pb-1">
                      Select Domain
                    </div>
                    {skills.map((cat, idx) => {
                      const isActive = idx === activeDomainIndex;
                      return (
                        <button
                          key={cat.index}
                          type="button"
                          onClick={() => setActiveDomainIndex(idx)}
                          className={`shrink-0 lg:shrink text-left px-3.5 py-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                            isActive
                              ? "bg-cobalt/15 border-cobalt/50 text-white shadow-sm"
                              : "bg-neutral-900/40 border-neutral-800/70 text-neutral-400 hover:text-white hover:border-neutral-700"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {domainIcons[cat.index]}
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono text-neutral-500">
                                {cat.index}
                              </div>
                              <div className="text-xs sm:text-sm font-semibold truncate">
                                {cat.name}
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono text-neutral-500 shrink-0">
                            {cat.skills.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Active Domain Skills Canvas (8 cols) */}
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 pb-4">
                        <div className="flex items-center gap-2.5">
                          {domainIcons[activeCategory.index]}
                          <h3 className="text-xl sm:text-2xl font-bold text-white">
                            {activeCategory.name}
                          </h3>
                        </div>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                          Domain {activeCategory.index} / 06
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                        {activeCategory.description}
                      </p>

                      {/* Skills Cards Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                        {activeCategory.skills.map((skill, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-4 rounded-xl border bg-neutral-900/50 border-neutral-800/80 hover:border-cobalt/45 transition-all flex items-center"
                          >
                            <span className="text-sm font-semibold text-white">
                              {skill.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 border-t border-neutral-800/70 pt-3">
                      <span>C++ · PYTHON · SQL · NEXT.JS · FASTAPI</span>
                      <span>JNTUH CSE</span>
                    </div>
                  </div>
                </div>
              )}

              {/* --------------------------------------------------------
                  VIEW 2: CS FOUNDATIONS vs APPLIED STACK SLIDER
                 -------------------------------------------------------- */}
              {viewMode === "comparison" && (
                <div className="relative w-full h-[460px] sm:h-[490px] cursor-crosshair">
                  {/* Right Side: APPLIED AI & WEB STACK */}
                  <div className="absolute inset-0 bg-[#080B14] flex flex-col justify-between p-6 sm:p-12">
                    <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-cobalt/25 blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex items-center justify-end text-xs font-mono text-neutral-400">
                      <span className="text-cobalt font-bold tracking-widest flex items-center gap-2 whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-cobalt" />
                        APPLIED AI &amp; WEB STACK
                      </span>
                    </div>

                    <div className="relative z-10 max-w-md ml-auto text-right space-y-3">
                      <div className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-cobalt text-white font-bold">
                        PRODUCTION TOOLS
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                        Full-Stack, Vision &amp; LLMs
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
                        Building real-world products with Next.js, React, FastAPI, Prisma, PostgreSQL, InsightFace, OpenCV, ONNX Runtime, Docker, and RAG.
                      </p>

                      <div className="flex flex-wrap justify-end gap-1.5 pt-2">
                        {["Next.js", "FastAPI", "InsightFace", "ONNX", "PostgreSQL", "Docker"].map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-900/90 border border-cobalt/40 text-white"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 flex justify-end text-[11px] font-mono text-neutral-500">
                      DRAG SLIDER TO COMPARE ➔
                    </div>
                  </div>

                  {/* Left Side: CS FUNDAMENTALS */}
                  <div
                    className="absolute inset-0 bg-[#141414] border-r-2 border-white flex flex-col justify-between p-6 sm:p-12 overflow-hidden shadow-2xl"
                    style={{ width: `${sliderPos}%` }}
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-neutral-400 whitespace-nowrap">
                      <span className="font-semibold tracking-wider">CS FUNDAMENTALS</span>
                    </div>

                    <div className="max-w-md space-y-3">
                      <div className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-neutral-800 text-neutral-300">
                        CORE THEORY
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-200">
                        Languages &amp; Core CS
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                        Grounded in C++, Python, Java, C, and SQL alongside Data Structures &amp; Algorithms, Operating Systems, DBMS, Computer Networks, and OOP.
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {["C++", "Python", "DSA", "OS", "DBMS", "CN & OOP"].map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-900/80 border border-neutral-700 text-neutral-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-[11px] font-mono text-neutral-500 whitespace-nowrap">
                      ENGINEERING FOUNDATION
                    </div>
                  </div>

                  {/* Drag Handle Bar */}
                  <div
                    onPointerDown={handlePointerDown}
                    className="absolute top-0 bottom-0 w-8 -ml-4 z-30 flex items-center justify-center cursor-ew-resize group"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="w-1 h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                    <div className="absolute w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110 active:scale-95">
                      <MoveHorizontal className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              )}

              {/* --------------------------------------------------------
                  VIEW 3: INTERACTIVE SKILL CONSTELLATION GRID
                 -------------------------------------------------------- */}
              {viewMode === "matrix" && (
                <div className="relative w-full min-h-[460px] sm:min-h-[490px] p-6 sm:p-10 flex flex-col justify-between bg-black cursor-crosshair">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-400 z-10">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cobalt animate-ping" />
                      SKILL CONSTELLATION // HOVER A DOMAIN TO REVEAL
                    </span>
                    <span className="hidden sm:inline text-sky-300">
                      ILLUMINATING: {skills[constellationIndex]?.index} · {skills[constellationIndex]?.name.toUpperCase()}
                    </span>
                  </div>

                  {/* Cursor-Reactive Dots Grid */}
                  <div className="absolute inset-0 grid grid-cols-24 sm:grid-cols-32 gap-1.5 p-6 opacity-90 overflow-hidden pointer-events-none">
                    {Array.from({ length: 384 }).map((_, i) => {
                      const col = i % 24;
                      const row = Math.floor(i / 24);
                      const nodeX = (col / 24) * 100;
                      const nodeY = (row / 16) * 100;

                      const dx = nodeX - mousePos.x;
                      const dy = nodeY - mousePos.y;
                      const dist = Math.sqrt(dx * dx + dy * dy);

                      const intensity = Math.max(0, 1 - dist / 28);
                      const glowColor =
                        intensity > 0.6
                          ? "rgba(255, 255, 255, 1)"
                          : intensity > 0.2
                          ? "rgba(49, 94, 251, 0.85)"
                          : "rgba(30, 30, 30, 0.4)";

                      return (
                        <div
                          key={i}
                          className="w-full aspect-square rounded-full transition-all duration-100"
                          style={{
                            backgroundColor: glowColor,
                            boxShadow:
                              intensity > 0.4
                                ? `0 0 ${intensity * 14}px rgba(49, 94, 251, ${intensity})`
                                : "none",
                            opacity: intensity > 0 ? 1 : 0.2,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Foreground Interactive Constellation Nodes + Live Reveal */}
                  <div className="relative z-10 w-full space-y-5 my-auto py-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {skills.map((cat, idx) => {
                        const isLit = idx === constellationIndex;
                        return (
                          <button
                            key={cat.index}
                            type="button"
                            onMouseEnter={() => setConstellationIndex(idx)}
                            onFocus={() => setConstellationIndex(idx)}
                            onClick={() => setConstellationIndex(idx)}
                            className={`text-left p-3.5 rounded-xl border backdrop-blur-md transition-all duration-200 ${
                              isLit
                                ? "bg-cobalt/20 border-cobalt/70 shadow-[0_0_24px_rgba(49,94,251,0.3)] scale-[1.02]"
                                : "bg-black/70 border-white/10 opacity-55 hover:opacity-90"
                            }`}
                          >
                            <div className="flex items-center justify-between text-[10px] font-mono uppercase">
                              <span className={isLit ? "text-sky-300 font-bold" : "text-neutral-400"}>
                                {cat.index}
                              </span>
                              <span className="text-neutral-500">
                                {cat.skills.length} skills
                              </span>
                            </div>
                            <div className="text-xs sm:text-sm font-semibold text-white mt-1 truncate">
                              {cat.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Live Revealed Domain Panel */}
                    {skills[constellationIndex] && (
                      <div className="p-4 sm:p-5 rounded-2xl bg-black/85 border border-cobalt/40 backdrop-blur-md space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {domainIcons[skills[constellationIndex].index]}
                            <span className="text-sm sm:text-base font-bold text-white">
                              {skills[constellationIndex].name}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-sky-300">
                            {skills[constellationIndex].description}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {skills[constellationIndex].skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/15"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs font-mono text-neutral-400 border-t border-neutral-900 pt-3">
                    <span>CURSOR: [{mousePos.x.toFixed(0)}%, {mousePos.y.toFixed(0)}%]</span>
                    <span className="text-emerald-400 font-bold">PYTHON · C++ · NEXT.JS · FASTAPI</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </InteractiveTilt>
      </div>
    </section>
  );
}
