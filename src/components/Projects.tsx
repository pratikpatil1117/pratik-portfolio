import React, { useState, useEffect } from 'react';
import { ExternalLink, X, ArrowRight, Sparkles, BookOpen, Layers, CheckCircle2 } from 'lucide-react';

interface Project {
  title: string;
  tag: string;
  desc: string;
  tech: string[];
  live?: string;
  study?: {
    purpose: string;
    role: string;
    challenges: string;
    learned: string;
  };
}

export const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const projects: Project[] = [
    {
      title: 'Portfolio Website',
      tag: 'This site',
      desc: 'My personal portfolio — dark glassmorphic design, dynamic neural canvas, interactive ML playground, and an interactive mini terminal.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      live: '#top',
      study: {
        purpose: 'Create a distinctive, interactive home for my academic journey, machine learning experiments, and technical skills.',
        role: 'Full end-to-end design and engineering — layouts, canvas animations, color systems, and responsiveness.',
        challenges: 'Balancing glassmorphic backdrop filters with high accessibility, and ensuring smooth 60fps canvas rendering across all viewports.',
        learned: 'How fine-grained details — micro-interactions, responsive typography, and tactile UI feedback — make a student portfolio stand out to recruiters.',
      },
    },
    {
      title: 'Interactive Algorithms Playground',
      tag: 'Live demo on page',
      desc: 'Dual interactive simulation: C++ star pattern generator alongside an interactive 2D Machine Learning Decision Boundary lab.',
      tech: ['React', 'HTML5 Canvas', 'KNN Algorithm', 'C++ Logic'],
      live: '#playground',
      study: {
        purpose: 'Bridge foundational coursework with interactive web visualization so visitors can test algorithms live.',
        role: 'Engineered the 2D classification grid generator, distance metrics, and C++ pattern loop engines.',
        challenges: 'Computing real-time Euclidean distances for grid-point classification without dropping animation frames.',
        learned: 'How algorithm logic formulated in C++ directly translates into performant client-side TypeScript workflows.',
      },
    },
    {
      title: 'Neural Note Synthesizer',
      tag: 'In Active Development',
      desc: 'Upcoming AI assistant project designed to ingest engineering lecture notes and generate automated concept graphs and self-quizzes.',
      tech: ['Python', 'PyTorch', 'Transformers', 'FastAPI'],
      live: 'https://github.com/pratikpatil1117',
      study: {
        purpose: 'Help engineering students retain complex mathematical and algorithmic concepts through automated knowledge extraction.',
        role: 'Model fine-tuning, pipeline architecture, and REST API development.',
        challenges: 'Handling domain-specific mathematical equations and code blocks during document parsing.',
        learned: 'Tokenizer nuances and retrieval augmentation patterns in state-of-the-art transformer pipelines.',
      },
    },
  ];

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            FEATURED PROJECTS
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Click any project card to inspect its technical architecture, design challenges, and key takeaways.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((proj) => (
            <div
              key={proj.title}
              onClick={() => setActiveProject(proj)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(proj);
                }
              }}
              className="glass-card group flex flex-col justify-between rounded-2xl p-7 text-left cursor-pointer hover:-translate-y-2 transition-all duration-300"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary">
                  {proj.tag}
                </span>

                <h3 className="mt-2 font-display text-3xl tracking-wide text-foreground group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {proj.desc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="chip rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
                <span>Inspect Architecture & Case Study</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Modal */}
        {activeProject && (
          <div
            className="glass-nav fixed inset-0 z-[70] flex items-center justify-center p-4"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} Case Study`}
          >
            <div
              className="glass-card max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8 relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {activeProject.tag}
                  </span>
                  <h3 className="mt-1 font-display text-4xl tracking-wide text-foreground">
                    {activeProject.title}
                  </h3>
                </div>

                <button
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="rounded-full border border-border bg-card/60 p-2 text-foreground hover:bg-card hover:text-primary transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Study Details */}
              {activeProject.study && (
                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="font-display text-xl text-primary tracking-wide">
                      1. Core Purpose
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {activeProject.study.purpose}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-xl text-primary tracking-wide">
                      2. Engineering Role & Stack
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {activeProject.study.role}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-xl text-primary tracking-wide">
                      3. Technical Hurdles & Problem Solving
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {activeProject.study.challenges}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-xl text-primary tracking-wide">
                      4. Key Takeaways
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {activeProject.study.learned}
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="chip rounded-full px-3 py-1 text-xs">
                      {t}
                    </span>
                  ))}
                </div>

                {activeProject.live && (
                  <a
                    href={activeProject.live}
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90"
                  >
                    <span>Visit / Live Link</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
