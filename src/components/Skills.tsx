import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  Wrench, 
  CheckCircle2,
  Sparkles,
  Terminal,
  Database,
  Cpu
} from 'lucide-react';

interface SkillItem {
  name: string;
  level: string;
  note: string;
  badge: string;
  glowColor: string;
}

interface SkillGroup {
  id: string;
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  skills: SkillItem[];
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'aiml' | 'tools'>('all');

  const marqueeTechnologies = [
    { name: 'Python', tag: 'Core Language', color: '#38bdf8' },
    { name: 'C++ 20', tag: 'DSA & Systems', color: '#818cf8' },
    { name: 'PyTorch', tag: 'Neural Nets', color: '#fb923c' },
    { name: 'TensorFlow', tag: 'Deep Learning', color: '#f59e0b' },
    { name: 'NumPy', tag: 'Vector Math', color: '#38bdf8' },
    { name: 'Pandas', tag: 'Data Science', color: '#a855f7' },
    { name: 'Scikit-learn', tag: 'ML Models', color: '#f97316' },
    { name: 'TypeScript', tag: 'Modern Web', color: '#60a5fa' },
    { name: 'React 18', tag: 'Interactive UI', color: '#38bdf8' },
    { name: 'Tailwind CSS', tag: 'Design System', color: '#06b6d4' },
    { name: 'PostgreSQL', tag: 'Databases', color: '#818cf8' },
    { name: 'Git & GitHub', tag: 'Version Control', color: '#f97316' },
    { name: 'Linux / Bash', tag: 'Environment', color: '#10b981' },
    { name: 'Docker', tag: 'Containers', color: '#38bdf8' },
  ];

  const skillGroups: SkillGroup[] = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: Code2,
      skills: [
        { name: 'Python', level: 'Advanced', note: 'Data science, ML models, scripting & automation', badge: 'Core', glowColor: 'rgba(56, 189, 248, 0.25)' },
        { name: 'C++', level: 'Intermediate', note: 'Data structures, algorithms, pointers & memory', badge: 'DSA', glowColor: 'rgba(129, 140, 248, 0.25)' },
        { name: 'JavaScript / TS', level: 'Proficient', note: 'DOM manipulation, React ecosystem & async patterns', badge: 'Web', glowColor: 'rgba(251, 191, 36, 0.25)' },
        { name: 'SQL', level: 'Familiar', note: 'Relational schema design, queries, joins & aggregates', badge: 'Data', glowColor: 'rgba(168, 85, 247, 0.25)' },
      ],
    },
    {
      id: 'aiml',
      title: 'Artificial Intelligence & Machine Learning',
      icon: Brain,
      skills: [
        { name: 'NumPy & Vectors', level: 'Active', note: 'N-dimensional matrix operations & broadcasting', badge: 'Math', glowColor: 'rgba(56, 189, 248, 0.25)' },
        { name: 'Pandas & ETL', level: 'Active', note: 'Data cleaning, feature engineering & exploration', badge: 'Analytics', glowColor: 'rgba(168, 85, 247, 0.25)' },
        { name: 'Scikit-learn', level: 'Active', note: 'Regression, classification, clustering & pipelines', badge: 'Models', glowColor: 'rgba(249, 115, 22, 0.25)' },
        { name: 'PyTorch Core', level: 'Foundations', note: 'Autograd engine, tensors & custom layer design', badge: 'Deep Learning', glowColor: 'rgba(251, 146, 60, 0.25)' },
        { name: 'TensorFlow / Keras', level: 'Foundations', note: 'Neural network training, metrics & evaluation', badge: 'Deep Learning', glowColor: 'rgba(245, 158, 11, 0.25)' },
      ],
    },
    {
      id: 'tools',
      title: 'Systems & Engineering Tools',
      icon: Wrench,
      skills: [
        { name: 'Git & GitHub', level: 'Daily', note: 'Branching strategies, pull requests & CI workflows', badge: 'VCS', glowColor: 'rgba(249, 115, 22, 0.25)' },
        { name: 'Linux / Terminal', level: 'Comfortable', note: 'Bash scripting, file permissions & process management', badge: 'OS', glowColor: 'rgba(16, 185, 129, 0.25)' },
        { name: 'VS Code Workflow', level: 'Primary', note: 'Advanced debugging, custom keybindings & profiling', badge: 'IDE', glowColor: 'rgba(56, 189, 248, 0.25)' },
        { name: 'Jupyter Lab', level: 'Daily', note: 'Iterative data prototyping, visualization & notebooks', badge: 'Lab', glowColor: 'rgba(245, 158, 11, 0.25)' },
      ],
    },
  ];

  const filteredGroups = activeTab === 'all' 
    ? skillGroups 
    : skillGroups.filter(g => g.id === activeTab);

  return (
    <section id="skills" className="relative py-28 overflow-hidden bg-card/10">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles size={13} />
              Technical Stack
            </div>
            <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl text-foreground">
              SKILLS & CAPABILITIES
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-muted-foreground">
              A comprehensive view of the algorithms, frameworks, and system tools I leverage daily.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 rounded-full border border-border bg-card/60 p-1 backdrop-blur-md">
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'languages', label: 'Languages' },
              { id: 'aiml', label: 'AI / ML' },
              { id: 'tools', label: 'Systems & Tools' },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isSelected ? 'text-primary-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeSkillsTab"
                      className="absolute inset-0 rounded-full bg-primary shadow-md"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Infinite Technology Marquee (Linear / SaaS style) */}
        <div className="relative mt-12 overflow-hidden py-4 [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex w-max animate-marquee space-x-4">
            {[...marqueeTechnologies, ...marqueeTechnologies].map((tech, i) => (
              <div
                key={i}
                className="glass-panel flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-mono font-medium shadow-sm hover:scale-105 transition-transform"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: tech.color }}
                />
                <span className="text-foreground font-semibold">{tech.name}</span>
                <span className="text-muted-foreground opacity-60">· {tech.tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-14 space-y-12">
          {filteredGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-2.5 text-primary font-display text-2xl tracking-wide">
                  <GroupIcon size={22} />
                  <span>{group.title}</span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      style={{
                        '--hover-glow': skill.glowColor,
                      } as React.CSSProperties}
                      className="glass-panel group relative overflow-hidden rounded-[1.75rem] p-6 hover:-translate-y-1.5 transition-all duration-300"
                    >
                      {/* Glow on hover */}
                      <div
                        aria-hidden="true"
                        style={{ backgroundColor: skill.glowColor }}
                        className="pointer-events-none absolute -right-10 -bottom-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="flex items-start justify-between">
                        <h4 className="font-display text-2xl font-bold tracking-wide text-foreground group-hover:text-primary transition-colors">
                          {skill.name}
                        </h4>
                        <span className="rounded-full bg-secondary border border-border px-2.5 py-0.5 text-[10px] font-mono font-semibold text-primary uppercase tracking-wider">
                          {skill.badge}
                        </span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        {skill.note}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3 text-[11px]">
                        <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                          <CheckCircle2 size={12} />
                          {skill.level}
                        </span>
                        <span className="font-mono text-muted-foreground text-[10px]">Verified Stack</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
