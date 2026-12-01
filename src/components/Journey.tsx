import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Award, Compass, Code2, Sparkles, BookOpen, CheckCircle, Calendar } from 'lucide-react';

// Smooth Count-Up hook / component
const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1600; // ms
    const stepTime = 25;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export const Journey: React.FC = () => {
  const timeline = [
    {
      period: 'Class X · Secondary',
      title: 'Strong Foundations — 84.2%',
      desc: 'Completed secondary education with distinction and discovered an initial passion for algorithms and computational problem-solving.',
      badge: 'Matriculation',
      icon: Award,
    },
    {
      period: 'Class XII · Higher Secondary',
      title: 'Choosing the Path — 81.4%',
      desc: 'Finished higher secondary science education and focused academic direction into Artificial Intelligence & Machine Learning.',
      badge: 'Science Stream',
      icon: Compass,
    },
    {
      period: 'First Year · Present',
      title: 'B.Tech AIML at Zeal College',
      desc: 'Commenced undergraduate engineering degree at Zeal College of Engineering & Research, Narhe, Pune — diving deep into Python, C++, Linear Algebra, and Calculus.',
      badge: 'Active Degree',
      icon: GraduationCap,
    },
    {
      period: 'Continuous · Building',
      title: 'Building in Public & Open Source',
      desc: 'Translating university theoretical coursework into interactive software, machine learning simulators, and high-performance algorithms.',
      badge: 'Engineering',
      icon: Code2,
    },
  ];

  const educationCards = [
    {
      label: 'Degree in Progress',
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institute: 'Zeal College of Engineering & Research',
      location: 'Narhe, Pune · First Year (Class of 2028)',
      status: 'Current GPA: Strong Standing',
      highlight: true,
    },
    {
      label: 'Higher Secondary School',
      degree: 'Class XII (Science & Mathematics)',
      institute: 'State Board Certification',
      location: 'Graduated: 81.40%',
      status: 'Academic Distinction',
      highlight: false,
    },
    {
      label: 'Secondary School',
      degree: 'Class X (Matriculation)',
      institute: 'State Board Certification',
      location: 'Graduated: 84.20%',
      status: 'High Honors',
      highlight: false,
    },
  ];

  return (
    <section id="journey" className="relative py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <BookOpen size={13} />
            Academic Narrative
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl text-foreground">
            MY JOURNEY
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-muted-foreground">
            Key milestones, educational rigor, and the dedication that drives my engineering career.
          </p>
        </div>

        {/* Milestone Stats Bar with Animated Count-Up */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel group rounded-[2rem] p-7 text-center hover:-translate-y-1 transition-transform duration-300"
          >
            <p className="font-display text-5xl sm:text-6xl font-bold text-primary">
              <AnimatedCounter target={14} suffix="+" />
            </p>
            <p className="mt-2 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              Technologies Mastered
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel group rounded-[2rem] p-7 text-center hover:-translate-y-1 transition-transform duration-300"
          >
            <p className="font-display text-5xl sm:text-6xl font-bold text-primary-hover">
              <AnimatedCounter target={5} suffix="+" />
            </p>
            <p className="mt-2 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              Projects & Labs Built
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel group rounded-[2rem] p-7 text-center hover:-translate-y-1 transition-transform duration-300"
          >
            <p className="font-display text-5xl sm:text-6xl font-bold text-foreground">
              <AnimatedCounter target={3} suffix="" />
            </p>
            <p className="mt-2 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              Academic Milestones
            </p>
          </motion.div>
        </div>

        {/* Timeline & Formal Education */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Left: Chronological Path */}
          <div className="space-y-8 lg:col-span-7">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
              <Calendar size={22} className="text-primary" />
              Chronological Timeline
            </h3>

            <div className="relative border-l-2 border-border pl-6 sm:pl-8 space-y-10">
              {timeline.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative group"
                  >
                    {/* Glowing Bullet centered cleanly on border-l-2 */}
                    <div className="absolute -left-[43px] sm:-left-[51px] top-1.5 flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-card text-primary shadow-md transition-transform duration-200 group-hover:scale-110">
                      <Icon size={15} />
                    </div>

                    <div className="glass-panel rounded-[1.75rem] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                          {item.period}
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-elevated border border-border px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                          {item.badge}
                        </span>
                      </div>

                      <h4 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Formal Education Summary */}
          <div className="space-y-6 lg:col-span-5">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
              <GraduationCap size={24} className="text-primary" />
              Education Records
            </h3>

            <div className="space-y-4">
              {educationCards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className={`glass-panel rounded-[1.75rem] p-6 transition-all duration-300 hover:border-primary/50 ${
                    card.highlight ? 'border-primary/40 shadow-xl shadow-primary/5' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
                      {card.label}
                    </span>
                    {card.highlight && (
                      <span className="flex items-center gap-1 rounded-full bg-primary/15 border border-primary/25 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
                        <Sparkles size={10} /> Active Campus
                      </span>
                    )}
                  </div>

                  <h4 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    {card.degree}
                  </h4>

                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {card.institute}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs">
                    <span className="font-semibold text-primary">{card.location}</span>
                    <span className="font-mono text-muted-subtle text-[11px]">{card.status}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
