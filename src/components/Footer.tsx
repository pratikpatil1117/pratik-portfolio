import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border/80 bg-card/20 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left">
        <div className="space-y-1">
          <p className="font-display text-2xl tracking-wider text-foreground">
            PRATIK KHUPSE
          </p>
          <p className="text-xs text-muted-foreground">
            B.Tech AIML · Zeal College of Engineering & Research, Pune
          </p>
        </div>

        <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
          <span>Building</span> · <span>Learning</span> · <span>Evolving</span>
        </p>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Pratik Khupse. All rights reserved.
        </p>
      </div>

      {/* Floating Back-to-Top Button (Repositioned to bottom-6 right-6 with good z-index) */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-card/80 text-primary shadow-xl backdrop-blur-md transition-all hover:bg-primary hover:text-white hover:scale-110"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  );
};
