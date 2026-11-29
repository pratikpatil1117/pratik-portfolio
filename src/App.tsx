import React, { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { NeuralBackground } from './components/NeuralBackground';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { PlaygroundSection } from './components/PlaygroundSection';
import { GitHubActivity } from './components/GitHubActivity';
import { MiniTerminal } from './components/MiniTerminal';
import { LearningJournal } from './components/LearningJournal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Modern Custom Cursor & Spotlight */}
      <CustomCursor />

      {/* Subtle Mesh & Synaptic Background */}
      <NeuralBackground />

      {/* Floating Dynamic Dock Navbar */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main Experience Flow */}
      <main className="relative z-10">
        <Hero />
        <Journey />
        <Skills />
        <Projects />
        <PlaygroundSection />
        <GitHubActivity />
        <MiniTerminal />
        <LearningJournal />
        <Contact />
      </main>

      {/* Status Footer */}
      <Footer />
    </div>
  );
};

export default App;
