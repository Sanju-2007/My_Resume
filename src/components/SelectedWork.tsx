"use client";

import React, { useState } from "react";
import { ArrowUpRight, Github, Layers, Eye } from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";
import { OriginRect, ProjectModal } from "./ProjectModal";
import { InteractiveTilt } from "./InteractiveTilt";

export function SelectedWork() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);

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
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-ink-border/60 gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cobalt font-semibold">
            01 // Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink-primary mt-2">
            Selected Work
          </h2>
        </div>
        <p className="text-base sm:text-lg font-serif italic text-ink-secondary max-w-md">
          Select any project card to review its architecture, engineering metrics, and source repository.
        </p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, index) => {
          const isSelected = selectedProject?.id === project.id;
          return (
            <InteractiveTilt
              key={project.id}
              maxTilt={3}
              glareOpacity={0.12}
              className="h-full"
            >
              <article
                aria-labelledby={`project-title-${project.id}`}
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest("a") || target.closest("button")) return;
                  handleReviewProject(project, e.currentTarget);
                }}
                className={`group h-full flex flex-col justify-between rounded-3xl border border-ink-border/80 bg-canvas-pure shadow-card hover:shadow-float hover:border-ink-secondary/40 transition-all duration-300 overflow-hidden cursor-pointer ${
                  isSelected ? "opacity-40 scale-[0.98]" : "opacity-100"
                }`}
              >
                <div>
                  {/* Top Accent Bar */}
                  <div
                    className="h-1.5 w-full transition-opacity duration-300 opacity-85 group-hover:opacity-100"
                    style={{ backgroundColor: project.accentColor || "#315EFB" }}
                  />

                  <div className="p-6 sm:p-8 space-y-5">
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
                        <Layers className="w-3 h-3 text-cobalt" />
                        <span>{project.category}</span>
                      </div>
                      <h3
                        id={`project-title-${project.id}`}
                        className="text-xl sm:text-2xl font-bold tracking-tight text-ink-primary group-hover:text-cobalt transition-colors"
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base font-serif italic text-ink-secondary leading-snug">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Concise Overview */}
                    <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
                      {project.solution}
                    </p>

                    {/* Key Metrics Trio */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-3 gap-2.5 pt-1">
                        {project.metrics.map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            className="p-2.5 rounded-xl bg-canvas-subtle/80 border border-ink-border/60"
                          >
                            <div className="text-[10px] font-mono uppercase text-ink-muted truncate">
                              {metric.label}
                            </div>
                            <div className="text-sm sm:text-base font-bold font-mono text-ink-primary mt-0.5 truncate">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Technology Stack Preview */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 6).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-canvas-subtle text-ink-secondary border border-ink-border/50"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-ink-muted">
                          +{project.technologies.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Bottom Action Bar: Review Trigger + Git Repo Link */}
                <div className="px-6 sm:px-8 py-4 bg-canvas-subtle/50 border-t border-ink-border/60 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      const card = e.currentTarget.closest("article");
                      handleReviewProject(project, card);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink-primary text-canvas hover:bg-cobalt text-xs font-medium transition-colors shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Review Project</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-secondary hover:text-ink-primary transition-colors py-1"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Git Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            </InteractiveTilt>
          );
        })}
      </div>

      {/* Pop-Out Spin Review Dialog */}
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
