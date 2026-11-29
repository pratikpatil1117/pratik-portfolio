import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, X, ArrowUpRight, Sparkles, Layers, Code2, Cpu, CheckCircle2, ChevronRight } from 'lucide-react';
import { GitHubIcon } from './Icons';

interface Project {
  id: string;
  title: string;
  tag: string;
  category: string;
  desc: string;
  tech: string[];
  gradient: string;
  accentColor: string;
  live?: string;
  github?: string;
  metrics?: string;
  study?: {
    purpose: string;
    architecture: string[];
    challenges: string;
    learned: string;
  };
}

// 3D Tilt Card with Spotlight & Border Beam
const ProjectTiltCard: React.FC<{
  project: Project;
  onOpenStudy: (p: Project) => void;
  index: number;
}> = ({ project, onOpenStudy, index }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { damping: 20, stiffness: 200 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { damping: 20, stiffness: 200 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-1000 h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => {
          handleMouseMove(e);
          setIsHovered(true);
        }}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpenStudy(project)}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-panel group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] p-7 sm:p-8 cursor-pointer transition-all duration-300 hover:shadow-2xl"
      >
        {/* Top Gradient Ambient Beam */}
        <div
          aria-hidden="true"
          className={`absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${project.gradient} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40 pointer-events-none`}
        />

        {/* Dynamic Cursor Spotlight Glare */}
        <div
          aria-hidden="true"
          style={{
            background: isHovered
              ? `radial-gradient(circle at ${(mouseX.get() + 0.5) * 100}% ${(mouseY.get() + 0.5) * 100}%, rgba(255,255,255,0.06) 0%, transparent 60%)`
              : 'none',
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />

        {/* Top Header */}
        <div style={{ transform: 'translateZ(25px)' }}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
              <Sparkles size={11} />
              {project.tag}
            </span>

            {project.metrics && (
              <span className="font-mono text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                {project.metrics}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-display text-3xl sm:text-4xl tracking-wide text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.desc}
          </p>
        </div>

        {/* Bottom Tech Pills and Action */}
        <div style={{ transform: 'translateZ(20px)' }} className="mt-8 pt-5 border-t border-border/50">
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-secondary/80 border border-border/70 px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-primary group-hover:text-foreground transition-colors">
            <span className="flex items-center gap-1">
              Case Study & System Spec
              <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <ArrowUpRight size={14} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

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
      id: 'portfolio',
      title: 'World-Class Portfolio OS',
      tag: 'This Site · Vercel & Apple Style',
      category: 'Full-Stack & Systems UI',
      desc: 'Next-generation personal portfolio engineered with 60fps hardware-accelerated animations, Apple spring physics, interactive AI simulator, and a glass dock interface.',
      tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      gradient: 'from-purple-600 to-indigo-600',
      accentColor: '#a855f7',
      live: '#top',
      metrics: '100 Lighthouse Perf',
      github: 'https://github.com/pratikpatil1117',
      study: {
        purpose: 'Create a benchmark portfolio experience that merges Apple elegance with Vercel and Linear micro-interactions to instantly captivate recruiters.',
        architecture: [
          'Framer Motion layout projection for zero-jank active dock pills',
          'HTML5 Canvas 2D spatial coordinate mapping for live neural mesh',
          'CSS 3D perspective transforms with damped spring interpolation',
          'Native reduced-motion media query listener for universal accessibility'
        ],
        challenges: 'Balancing multi-layer backdrop blurs with 60fps refresh rates on mobile devices without layout thrashing.',
        learned: 'How spatial visual hierarchy, tactile magnetic buttons, and micro-delight moments dramatically increase time-on-page.',
      },
    },
    {
      id: 'playground',
      title: 'Interactive AI & Algorithm Lab',
      tag: 'Live Interactive Demo',
      category: 'Machine Learning & Simulation',
      desc: 'Real-time client-side machine learning simulator featuring 2D K-Nearest Neighbors (KNN) decision boundaries alongside a C++ star matrix generation engine.',
      tech: ['TypeScript', 'HTML5 Canvas', 'KNN Classifier', 'C++ Loop Logic'],
      gradient: 'from-cyan-500 to-blue-600',
      accentColor: '#06b6d4',
      live: '#playground',
      metrics: 'Zero Server Latency',
      github: 'https://github.com/pratikpatil1117',
      study: {
        purpose: 'Demystify classification mathematics by allowing visitors to plot live training samples and see decision surfaces recalculate on the fly.',
        architecture: [
          'Real-time Euclidean distance matrix calculation on a discretized grid',
          'Centroid and K-Nearest-Neighbor weighted voting implementations',
          'Algorithmic C++ coordinate transposition (rows i, cols j) mirrored in TypeScript',
          'High-DPI retina display scaling canvas renderer'
        ],
        challenges: 'Optimizing grid resolution step sizes so complex multi-cluster boundaries render smoothly at 60fps.',
        learned: 'Foundational algorithmic concepts are identical across C++ and TypeScript — computational logic is universal.',
      },
    },
    {
      id: 'note-synthesizer',
      title: 'Neural Note Synthesizer',
      tag: 'In Active Development',
      category: 'Deep Learning & NLP',
      desc: 'AI-assisted lecture intelligence pipeline engineered to ingest raw engineering documents and generate structured knowledge graphs, formulas, and flashcards.',
      tech: ['Python 3.12', 'PyTorch', 'Transformers', 'FastAPI', 'Vector DB'],
      gradient: 'from-emerald-500 to-teal-600',
      accentColor: '#10b981',
      metrics: 'Architecture Active',
      github: 'https://github.com/pratikpatil1117',
      study: {
        purpose: 'Empower STEM undergraduates to extract mathematical formulas, theorem proofs, and code snippets from unorganized university lecture slides.',
        architecture: [
          'FastAPI asynchronous microservice for tokenized document chunking',
          'Embedding retrieval pipeline using vector embeddings and cosine similarity',
          'Domain-adapted transformer prompts fine-tuned on engineering coursework',
          'Automated question-answer graph generation with topological sorting'
        ],
        challenges: 'Preserving LaTeX mathematical syntax and indented C++ code snippets during text tokenization.',
        learned: 'Effective chunking strategies and context window budgeting are paramount for accurate technical note extraction.',
      },
    },
  ];

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Code2 size={13} />
              Engineered Works
            </div>
            <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl text-foreground">
              FEATURED PROJECTS
            </h2>
            <p className="max-w-xl text-muted-foreground text-sm sm:text-base">
              A curated selection of machine learning architectures, interactive systems, and high-performance applications.
            </p>
          </div>

          <a
            href="https://github.com/pratikpatil1117"
            target="_blank"
            rel="noreferrer"
            className="self-start md:self-auto flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-all backdrop-blur-sm"
          >
            <GitHubIcon size={14} />
            <span>View All on GitHub</span>
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* 3D Tilt Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {projects.map((proj, idx) => (
            <ProjectTiltCard
              key={proj.id}
              project={proj}
              onOpenStudy={(p) => setActiveProject(p)}
              index={idx}
            />
          ))}
        </div>

        {/* Case Study Modal (Linear / Apple style drawer) */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="absolute inset-0 bg-black/75 backdrop-blur-md"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 20 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass-dock relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[2.5rem] p-7 sm:p-10 shadow-2xl z-10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {activeProject.category}
                      </span>
                      {activeProject.metrics && (
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          {activeProject.metrics}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-4xl sm:text-5xl tracking-wide text-foreground">
                      {activeProject.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => setActiveProject(null)}
                    aria-label="Close modal"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 text-foreground hover:bg-card hover:text-primary transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Case Study Details */}
                {activeProject.study && (
                  <div className="mt-7 space-y-7">
                    <div>
                      <h4 className="flex items-center gap-2 font-display text-2xl text-primary tracking-wide">
                        <Sparkles size={18} />
                        1. System Purpose & Core Objective
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {activeProject.study.purpose}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-display text-2xl text-primary tracking-wide">
                        <Layers size={18} />
                        2. Engineering & Architectural Highlights
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {activeProject.study.architecture.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                            <CheckCircle2 size={16} className="mt-0.5 text-primary shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-display text-2xl text-primary tracking-wide">
                        <Cpu size={18} />
                        3. Technical Hurdles & Performance Optimization
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {activeProject.study.challenges}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-display text-2xl text-primary tracking-wide">
                        <CheckCircle2 size={18} />
                        4. Key Engineering Takeaways
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {activeProject.study.learned}
                      </p>
                    </div>
                  </div>
                )}

                {/* Tech Pills & Live Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tech.map((t) => (
                      <span key={t} className="rounded-full bg-secondary/80 border border-border/80 px-3 py-1 text-xs font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        <GitHubIcon size={14} />
                        <span>Source Code</span>
                      </a>
                    )}
                    {activeProject.live && (
                      <a
                        href={activeProject.live}
                        onClick={() => setActiveProject(null)}
                        className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-primary-foreground shadow-md hover:bg-primary/90 transition-all hover:scale-105"
                      >
                        <span>Launch App</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
