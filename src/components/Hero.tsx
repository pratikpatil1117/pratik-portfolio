import React, { useState, useEffect } from 'react';
import { Mail, FileText, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';

export const Hero: React.FC = () => {
  const roles = [
    'AIML Undergraduate',
    'C++ Programmer & DSA',
    'Python & Machine Learning',
    'Web Developer & Explorer'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Heading and Intro */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles size={14} className="animate-spin" style={{ animationDuration: '4s' }} />
              B.Tech AIML Undergraduate
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-7xl font-extrabold tracking-tight sm:text-8xl md:text-9xl">
                PRATIK <br />
                <span className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
                  KHUPSE
                </span>
              </h1>
              
              <div className="flex items-center gap-2 font-display text-2xl uppercase tracking-wider text-muted-foreground sm:text-3xl">
                <span>Focus:</span>
                <span className="text-primary">{displayedText}</span>
                <span className="inline-block h-6 w-0.5 bg-primary animate-pulse" />
              </div>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Turning ideas into digital experiences — one project, one pattern, one line of code at a time.
              Focused on artificial intelligence, data structures in C++, and clean software design.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/pratik1117"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium transition-all hover:border-primary hover:bg-card hover:text-primary hover:shadow-lg hover:shadow-primary/10"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
              <a
                href="https://github.com/pratikpatil1117"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium transition-all hover:border-primary hover:bg-card hover:text-primary hover:shadow-lg hover:shadow-primary/10"
              >
                <GitHubIcon size={16} />
                GitHub
              </a>
              <a
                href="mailto:pratikkhupse07@gmail.com"
                className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium transition-all hover:border-primary hover:bg-card hover:text-primary hover:shadow-lg hover:shadow-primary/10"
              >
                <Mail size={16} />
                Email
              </a>
              <a
                href="/Pratik-Khupse-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:scale-105"
              >
                <FileText size={16} />
                Résumé
              </a>
            </div>
          </div>

          {/* Right Column: Hero Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              {/* Subtle back glowing accent */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary to-accent opacity-30 blur-2xl transition duration-1000 group-hover:opacity-100" />

              <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center">
                {/* Monogram Icon */}
                <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 border border-primary/30 shadow-inner">
                  <span className="font-display text-5xl font-bold tracking-wider text-primary">
                    PK
                  </span>
                  <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-25" style={{ animationDuration: '3s' }} />
                </div>

                <h2 className="font-display text-4xl tracking-wide text-foreground">
                  PRATIK KHUPSE
                </h2>
                <p className="mt-1 text-sm font-semibold text-primary">
                  B.Tech AIML Student
                </p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin size={13} className="text-primary" />
                  Zeal College of Engg. & Research · Pune, India
                </p>

                <div className="mt-6 flex items-center justify-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 py-1.5 px-4 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open to internships & collaborations
                </div>

                <div className="mt-6 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  Currently exploring neural network architectures and C++ algorithmic optimization.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
