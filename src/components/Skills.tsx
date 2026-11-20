import React, { useState } from 'react';
import { 
  Terminal, 
  Cpu, 
  Wrench, 
  Database, 
  Code2, 
  Brain, 
  CheckCircle2,
  Layers,
  Sparkles
} from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'aiml' | 'tools'>('all');

  const skillGroups = [
    {
      id: 'languages',
      title: 'Languages',
      icon: Code2,
      skills: [
        { name: 'Python', level: 'Familiar', note: 'Scripting, Automation & ML', badge: 'Core' },
        { name: 'C++', level: 'Intermediate', note: 'Data Structures, Algorithms & Logic', badge: 'DSA' },
        { name: 'JavaScript', level: 'Intermediate', note: 'DOM manipulation & Modern Web', badge: 'Web' },
        { name: 'SQL', level: 'Familiar', note: 'Relational Queries & Database Design', badge: 'Data' },
      ],
    },
    {
      id: 'aiml',
      title: 'AI / Machine Learning',
      icon: Brain,
      skills: [
        { name: 'NumPy', level: 'Active', note: 'Matrix operations & Vectorized maths', badge: 'Math' },
        { name: 'Pandas', level: 'Active', note: 'DataFrames, ETL & Data Cleaning', badge: 'Analysis' },
        { name: 'Scikit-learn', level: 'Exploring', note: 'Supervised & Unsupervised ML models', badge: 'Models' },
        { name: 'TensorFlow', level: 'Foundations', note: 'Neural networks & Tensors', badge: 'Deep Learning' },
        { name: 'PyTorch', level: 'Foundations', note: 'Autograd & Deep Learning workflows', badge: 'Deep Learning' },
      ],
    },
    {
      id: 'tools',
      title: 'Development Tools & Platforms',
      icon: Wrench,
      skills: [
        { name: 'Git', level: 'Daily', note: 'Version control & Team collaboration', badge: 'VCS' },
        { name: 'Jupyter', level: 'Daily', note: 'Exploratory data analysis & Prototyping', badge: 'Notebook' },
        { name: 'VS Code', level: 'Primary', note: 'Custom workspace, Debugging & Extensions', badge: 'Editor' },
        { name: 'Linux', level: 'Comfortable', note: 'Bash scripting, CLI & Permissions', badge: 'OS' },
      ],
    },
  ];

  const filteredGroups = activeTab === 'all' 
    ? skillGroups 
    : skillGroups.filter(g => g.id === activeTab);

  return (
    <section id="skills" className="relative py-24 bg-card/10">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              SKILLS & TOOLS
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Technologies and frameworks I actively study and apply in production code.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'languages', label: 'Languages' },
              { id: 'aiml', label: 'AI / ML' },
              { id: 'tools', label: 'Tools' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105'
                    : 'glass-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-12 space-y-10">
          {filteredGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.id} className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-display text-2xl tracking-wide">
                  <GroupIcon size={20} />
                  <span>{group.title}</span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="glass-card group relative overflow-hidden rounded-2xl p-5 hover:-translate-y-1.5 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="font-display text-2xl font-bold tracking-wide text-foreground group-hover:text-primary transition-colors">
                          {skill.name}
                        </h4>
                        <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-[10px] font-semibold text-primary uppercase tracking-wider">
                          {skill.badge}
                        </span>
                      </div>

                      <p className="mt-2 text-xs font-medium text-muted-foreground leading-relaxed">
                        {skill.note}
                      </p>

                      <div className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-primary">
                        <CheckCircle2 size={12} />
                        <span>{skill.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
