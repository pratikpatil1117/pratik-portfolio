import React, { useState, useEffect } from 'react';
import { ArrowUp, Sparkles, Terminal, Heart } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';

export const Footer: React.FC = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border bg-surface py-14 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand & Academic Info */}
          <div className="space-y-1.5">
            <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              PRATIK KHUPSE
            </p>
            <p className="text-xs text-muted-foreground">
              B.Tech Artificial Intelligence & Machine Learning · Zeal College of Engineering & Research, Pune
            </p>
          </div>

          {/* System Status & Local Time */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational</span>
            </div>

            <div className="rounded-full border border-border bg-card px-3.5 py-1.5 text-muted-foreground">
              <span>IST (Pune): </span>
              <span className="text-foreground font-semibold">{currentTime || '11:45 PM'}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-border pt-8 flex flex-col items-center justify-between gap-4 text-xs text-muted-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} Pratik Khupse. Midnight Obsidian × Electric Orange Edition.</p>

          <div className="flex items-center gap-5 text-muted-foreground">
            <a
              href="https://github.com/pratikpatil1117"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
            >
              <GitHubIcon size={14} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/pratik1117"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
            >
              <LinkedInIcon size={14} />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:pratikkhupse07@gmail.com"
              className="hover:text-primary transition-colors duration-200"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Floating Back-to-Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-primary/45 bg-card text-primary shadow-2xl backdrop-blur-md transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:bg-primary-pressed hover:scale-110 active:scale-95"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  );
};
