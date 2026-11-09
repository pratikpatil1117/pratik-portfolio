import React, { useState, useEffect } from 'react';
import { GraduationCap, Award, Compass, Code2, Sparkles, BookOpen } from 'lucide-react';

export const Journey: React.FC = () => {
  const [techCount, setTechCount] = useState(13);
  const [projectCount, setProjectCount] = useState(3);
  const [milestoneCount, setMilestoneCount] = useState(3);

  const timeline = [
    {
      period: 'Class X',
      title: 'Strong Foundations — 84.2%',
      desc: 'Completed secondary education with distinction and discovered an initial passion for computational problem-solving.',
      icon: Award,
    },
    {
      period: 'Class XII',
      title: 'Choosing the Path — 81.4%',
      desc: 'Finished higher secondary education and dedicated career direction to Artificial Intelligence & Machine Learning.',
      icon: Compass,
    },
    {
      period: 'First Year',
      title: 'B.Tech AIML at Zeal College',
      desc: 'Commenced undergraduate degree at Zeal College of Engineering & Research, Narhe, Pune — diving deep into Python, C++, Linear Algebra and probability.',
      icon: GraduationCap,
    },
    {
      period: 'Today',
      title: 'Building in Public',
      desc: 'Translating academic concepts into live projects, full-stack applications, interactive playgrounds, and machine learning models.',
      icon: Code2,
    },
  ];

  const educationCards = [
    {
      label: 'Currently Studying',
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institute: 'Zeal College of Engineering & Research',
      location: 'Narhe, Pune · First Year',
      highlight: true,
    },
    {
      label: 'Higher Secondary',
      degree: 'Class XII (Science Stream)',
      institute: 'State Board Certification',
      location: 'Score: 81.4%',
      highlight: false,
    },
    {
      label: 'Secondary',
      degree: 'Class X (Matriculation)',
      institute: 'State Board Certification',
      location: 'Score: 84.2%',
      highlight: false,
    },
  ];

  return (
    <section id="journey" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="space-y-3">
          <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            MY JOURNEY
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            The road so far — academic milestones, core foundations, and what's next.
          </p>
        </div>

        {/* Milestone Stats Bar - Pre-populated with real values (No 0 flash bug) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="glass-card rounded-2xl p-6 text-center">
            <p className="font-display text-6xl font-bold text-primary">{techCount}+</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Technologies Explored
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <p className="font-display text-6xl font-bold text-accent">{projectCount}+</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Projects Showcase
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <p className="font-display text-6xl font-bold text-foreground">{milestoneCount}</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Academic Milestones
            </p>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {/* Left: Journey Timeline */}
          <div className="space-y-8 lg:col-span-7">
            <h3 className="font-display text-3xl tracking-wide text-foreground flex items-center gap-2">
              <BookOpen size={22} className="text-primary" />
              Chronological Path
            </h3>

            <div className="relative border-l-2 border-border/80 pl-6 space-y-10">
              {timeline.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="relative group">
                    {/* Glowing bullet */}
                    <div className="absolute -left-[35px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-card text-primary shadow-sm transition-transform group-hover:scale-110">
                      <Icon size={14} />
                    </div>

                    <div className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1">
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary">
                        {item.period}
                      </span>
                      <h4 className="mt-1 font-display text-2xl tracking-wide text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Formal Education Summary */}
          <div className="space-y-6 lg:col-span-5">
            <h3 className="font-display text-3xl tracking-wide text-foreground flex items-center gap-2">
              <GraduationCap size={24} className="text-primary" />
              Education Records
            </h3>

            <div className="space-y-4">
              {educationCards.map((card, idx) => (
                <div
                  key={idx}
                  className={`glass-card rounded-2xl p-6 transition-all hover:border-primary/50 ${
                    card.highlight ? 'border-primary/40 shadow-lg shadow-primary/5' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {card.label}
                    </span>
                    {card.highlight && (
                      <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                        <Sparkles size={11} /> Primary
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2 font-display text-2xl tracking-wide text-foreground">
                    {card.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {card.institute}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-primary/90">
                    {card.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
