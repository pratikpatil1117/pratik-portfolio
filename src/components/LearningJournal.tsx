import React, { useState } from 'react';
import { BookOpen, Calendar, ArrowRight, X, Clock, Sparkles } from 'lucide-react';

interface JournalEntry {
  title: string;
  tag: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export const LearningJournal: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<JournalEntry | null>(null);

  const entries: JournalEntry[] = [
    {
      title: 'What my first C++ patterns taught me',
      tag: 'C++ Foundations',
      date: 'Recent',
      readTime: '3 min read',
      excerpt: 'Loops, coordinate logic, and why printing nested star matrices is the best lesson in algorithmic control flow.',
      content: [
        'When first entering college programming labs, printing pyramid stars looks deceptively elementary. But the moment you must account for spacing offsets, symmetry, and zero-indexing simultaneously, you realize it is pure loop logic.',
        'Working with nested loops in C++ forces you to build mental models for two-dimensional coordinate systems (row i, column j).',
        'Key lesson: Before writing a single line of code, diagramming the index relationship on paper saves hours of off-by-one errors.',
      ],
    },
    {
      title: 'Starting AIML: What genuinely surprised me',
      tag: 'AI Journey',
      date: 'Recent',
      readTime: '4 min read',
      excerpt: 'First impressions of machine learning as a first-year undergraduate student — moving past the hype to mathematical fundamentals.',
      content: [
        'Coming into college, popular media portrays Artificial Intelligence as magic code blocks that generate answers out of nowhere.',
        'The biggest surprise of my first year was discovering that machine learning is fundamentally applied linear algebra, calculus, and matrix dot products.',
        'Understanding how gradient descent minimizes a loss surface makes the field far more grounded, rational, and exciting to study from scratch.',
      ],
    },
  ];

  return (
    <section className="relative py-24 bg-card/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <BookOpen size={13} />
            Engineering Journal
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            LEARNING JOURNAL
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Short reflections on coursework, technical hurdles, and algorithmic insights as a first-year undergraduate.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {entries.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveArticle(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setActiveArticle(item);
              }}
              className="glass-card group flex flex-col justify-between rounded-2xl p-7 text-left cursor-pointer hover:-translate-y-1.5 transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-primary">
                  <span className="uppercase tracking-wider">{item.tag}</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock size={12} />
                    {item.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl tracking-wide text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-primary">
                <span>Read Reflection</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Article Reader Modal */}
        {activeArticle && (
          <div
            className="glass-nav fixed inset-0 z-[70] flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
          >
            <div
              className="glass-card max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8 relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-border/60 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {activeArticle.tag}
                  </span>
                  <h3 className="mt-1 font-display text-3xl text-foreground">
                    {activeArticle.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="rounded-full border border-border bg-card/60 p-2 text-foreground hover:bg-card hover:text-primary"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {activeArticle.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-border/60 pt-4 flex justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90"
                >
                  Done Reading
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
