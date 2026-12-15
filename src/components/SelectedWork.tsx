"use client";

import React, { useState } from "react";
import { ArrowUpRight, Github, Layers, Eye } from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";
import { OriginRect, ProjectModal } from "./ProjectModal";

export function SelectedWork() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleReviewProject = (project: Project, cardElement: HTMLElement | null) => {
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

  return (
    <section id="work" className="py-24 sm:py-32 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-ink-border/60 gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cobalt font-semibold">
            01 // Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-primary mt-2">
            Selected Work
          </h2>
        </div>
        <p className="text-base sm:text-lg font-serif italic text-ink-secondary max-w-md">
          Hover across the overlapping deck and select any card to spin it to the top and review its full architecture.
        </p>
      </div>

      {/* Horizontal Overlapping Sidewards Card Deck */}
      <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pt-10 pb-14 overflow-x-auto">
        <div className="flex flex-nowrap items-stretch min-w-max lg:min-w-0 lg:justify-center py-2">
          {projects.map((project, index) => {
            const isSelected = selectedProject?.id === project.id;
            const isHovered = hoveredIndex === index;
            const isPushedRight = hoveredIndex !== null && index > hoveredIndex;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                style={{
                  zIndex: isHovered ? 40 : 10 + index,
                }}
                className={`relative shrink-0 w-[285px] sm:w-[325px] lg:w-[340px] transition-all duration-300 ease-out ${
                  index > 0 ? "-ml-16 sm:-ml-20 lg:-ml-24" : ""
                } ${isHovered ? "-translate-y-5 scale-[1.02]" : "translate-y-0 scale-100"} ${
                  isPushedRight ? "translate-x-12 sm:translate-x-14 lg:translate-x-16" : ""
                }`}
              >
                <article
                  aria-labelledby={`project-title-${project.id}`}
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest("a") || target.closest("button")) return;
                    handleReviewProject(project, e.currentTarget);
                  }}
                  className={`group h-full flex flex-col justify-between rounded-3xl border bg-canvas-pure overflow-hidden cursor-pointer transition-all duration-300 ${
                    isHovered
                      ? "border-cobalt/50 shadow-[0_24px_50px_-12px_rgba(23,23,23,0.22)]"
                      : "border-ink-border/90 shadow-[-16px_12px_32px_-12px_rgba(23,23,23,0.14)]"
                  } ${isSelected ? "opacity-30 scale-[0.97]" : "opacity-100"}`}
                >
                  <div>
                    {/* Top Accent Bar */}
                    <div
                      className="h-1.5 w-full transition-opacity duration-300 opacity-90 group-hover:opacity-100"
                      style={{ backgroundColor: project.accentColor || "#315EFB" }}
                    />

                    <div className="p-6 space-y-4">
                      {/* Card Header Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-ink-muted">
                            0{index + 1}
                          </span>
                          {project.badge && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cobalt-subtle text-cobalt font-medium border border-cobalt/20">
                              {project.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono text-ink-muted">
                          {project.year}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                          <Layers className="w-3 h-3 text-cobalt shrink-0" />
                          <span className="truncate">{project.category}</span>
                        </div>
                        <h3
                          id={`project-title-${project.id}`}
                          className="text-xl font-bold tracking-tight text-ink-primary group-hover:text-cobalt transition-colors leading-snug"
                        >
                          {project.title}
                        </h3>
                        <p className="text-sm font-serif italic text-ink-secondary leading-snug line-clamp-2">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Concise Overview */}
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-3">
                        {project.solution}
                      </p>

                      {/* Key Metrics Trio */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 pt-1">
                          {project.metrics.map((metric, mIdx) => (
                            <div
                              key={mIdx}
                              className="p-2 rounded-xl bg-canvas-subtle/90 border border-ink-border/60"
                            >
                              <div className="text-[9px] font-mono uppercase text-ink-muted truncate">
                                {metric.label}
                              </div>
                              <div className="text-xs sm:text-sm font-bold font-mono text-ink-primary mt-0.5 truncate">
                                {metric.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Technology Stack Preview */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.slice(0, 4).map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-canvas-subtle text-ink-secondary border border-ink-border/50"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-ink-muted">
                            +{project.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Action Bar: Review Trigger + Git Repo Link */}
                  <div className="px-6 py-4 bg-canvas-subtle/60 border-t border-ink-border/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        const card = e.currentTarget.closest("article");
                        handleReviewProject(project, card);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-ink-primary text-canvas hover:bg-cobalt text-xs font-medium transition-colors shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review Project</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-ink-secondary hover:text-ink-primary transition-colors py-1"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Git Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </div>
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
