import React, { useState } from 'react';
import { AIMLPlayground } from './AIMLPlayground';
import { PatternPlayground } from './PatternPlayground';
import { Sparkles, Brain, Terminal } from 'lucide-react';

export const PlaygroundSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'aiml' | 'patterns'>('aiml');

  return (
    <section id="playground" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles size={13} />
              Interactive Demos
            </div>
            <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              LIVE PLAYGROUND
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Don't just read about code — execute and visualize algorithms right here in your browser.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex rounded-full border border-border bg-card/60 p-1">
            <button
              onClick={() => setActiveTab('aiml')}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all ${
                activeTab === 'aiml'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Brain size={15} />
              AI/ML Visualizer
            </button>
            <button
              onClick={() => setActiveTab('patterns')}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all ${
                activeTab === 'patterns'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Terminal size={15} />
              C++ Pattern Lab
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="mt-10">
          {activeTab === 'aiml' ? <AIMLPlayground /> : <PatternPlayground />}
        </div>
      </div>
    </section>
  );
};
