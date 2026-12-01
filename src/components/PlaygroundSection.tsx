import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AIMLPlayground } from './AIMLPlayground';
import { PatternPlayground } from './PatternPlayground';
import { Sparkles, Brain, Terminal, Cpu } from 'lucide-react';

export const PlaygroundSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'aiml' | 'patterns'>('aiml');

  return (
    <section id="playground" className="relative py-28 overflow-hidden bg-surface/60 border-y border-border/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Cpu size={13} />
              Interactive Laboratories
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl text-foreground">
              ALGORITHM PLAYGROUND
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-muted-foreground">
              Execute machine learning classification models and algorithmic star patterns running entirely client-side.
            </p>
          </div>

          {/* Tab Selector with Framer Motion spring pill */}
          <div className="flex rounded-full border border-border bg-card p-1.5 backdrop-blur-md self-start md:self-auto">
            <button
              onClick={() => setActiveTab('aiml')}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors duration-200 ${
                activeTab === 'aiml' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {activeTab === 'aiml' && (
                <motion.div
                  layoutId="playgroundTabPill"
                  className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <Brain size={15} className="relative z-10" />
              <span className="relative z-10">AI/ML Visualizer</span>
            </button>

            <button
              onClick={() => setActiveTab('patterns')}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors duration-200 ${
                activeTab === 'patterns' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {activeTab === 'patterns' && (
                <motion.div
                  layoutId="playgroundTabPill"
                  className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <Terminal size={15} className="relative z-10" />
              <span className="relative z-10">C++ Pattern Engine</span>
            </button>
          </div>
        </div>

        {/* Dynamic Animated Content Container */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'aiml' ? <AIMLPlayground /> : <PatternPlayground />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
