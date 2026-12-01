import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Mail, FileText, ArrowUpRight, Sparkles, MapPin, Terminal, Copy, Check } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';

// Reusable Magnetic Button component
const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
}> = ({ children, className = '', onClick, href, target, rel }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.28);
    y.set((clientY - centerY) * 0.28);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: smoothX, y: smoothY }}
      className="inline-block"
    >
      <Component
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        whileTap={{ scale: 0.96 }}
        className={className}
      >
        {children}
      </Component>
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const roles = [
    'AIML Undergraduate',
    'C++ Algorithms & DSA',
    'Deep Learning Explorer',
    'Full-Stack Developer'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // 3D Card tilt motion values
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { damping: 20, stiffness: 200 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { damping: 20, stiffness: 200 });
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Typewriter effect
  useEffect(() => {
    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('pratikkhupse07@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="top" className="relative pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Cinematic Typography & Staggered Motion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 space-y-7 lg:col-span-7"
          >
            {/* Status Pill Badge (Apple / Linear style) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-[11px] sm:px-4 sm:text-xs font-semibold uppercase tracking-wider text-primary shadow-sm"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
              <span className="truncate">Available for Summer 2027 Internships</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl lg:text-[5.25rem] leading-[1.02] text-foreground">
                PRATIK{' '}
                <span className="bg-gradient-to-r from-primary via-primary-hover to-[#FFB088] bg-clip-text text-transparent">
                  KHUPSE
                </span>
              </h1>

              {/* Dynamic Role Rotator */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-xl font-semibold uppercase tracking-wide text-muted-foreground sm:text-2xl">
                <span>Engineering</span>
                <span className="inline-flex items-center gap-2">
                  <span className="text-primary font-bold">{displayedText}</span>
                  <span className="inline-block h-6 w-0.5 bg-primary animate-pulse" />
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              B.Tech Artificial Intelligence & Machine Learning student at{' '}
              <span className="text-foreground font-medium">Zeal College of Engineering & Research, Pune</span>.
              Obsessed with high-performance C++ systems, interactive intelligence, and clean, award-worthy web interfaces.
            </p>

            {/* Magnetic CTA Buttons & Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton
                href="#projects"
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary-hover active:bg-primary-pressed transition-colors duration-200"
              >
                <span>Explore Projects</span>
                <ArrowUpRight size={16} />
              </MagneticButton>

              <MagneticButton
                href="/Pratik-Khupse-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-3 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors duration-200 backdrop-blur-sm"
              >
                <FileText size={16} />
                <span>Resume</span>
              </MagneticButton>

              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-3 text-xs font-mono font-medium text-muted-foreground hover:border-primary/60 hover:text-primary transition-all duration-200 backdrop-blur-sm"
              >
                {copiedEmail ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Copied Email!' : 'pratikkhupse07@gmail.com'}</span>
              </button>
            </div>

            {/* Social Pill Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-muted-foreground">
              <span className="font-semibold uppercase tracking-wider text-muted-foreground/60">Connect:</span>
              <a
                href="https://github.com/pratikpatil1117"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-primary transition-colors whitespace-nowrap"
              >
                <GitHubIcon size={14} />
                <span>GitHub</span>
              </a>
              <span className="opacity-30">·</span>
              <a
                href="https://www.linkedin.com/in/pratik1117"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-primary transition-colors whitespace-nowrap"
              >
                <LinkedInIcon size={14} />
                <span>LinkedIn</span>
              </a>
              <span className="opacity-30">·</span>
              <a
                href="#contact"
                className="flex items-center gap-1.5 hover:text-primary transition-colors whitespace-nowrap"
              >
                <Mail size={14} />
                <span>Direct Message</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Tilt Card with Ray Glow & Shimmer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="perspective-1000 min-w-0 lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Electric Orange Ambient Ray */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-r from-primary via-primary-hover to-primary-pressed opacity-20 blur-2xl transition duration-500 pointer-events-none"
              />

              {/* 3D Motion Card */}
              <motion.div
                ref={cardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="glass-panel group relative overflow-hidden rounded-[2rem] p-8 text-center cursor-default shadow-2xl"
              >
                {/* Dynamic Spotlight Glare */}
                <motion.div
                  style={{
                    background: `radial-gradient(circle at 50% 50%, rgba(255, 107, 53, 0.1) 0%, transparent 65%)`,
                    transform: 'translateZ(1px)',
                  }}
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Avatar Monogram */}
                <div
                  style={{ transform: 'translateZ(40px)' }}
                  className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 via-primary-hover/10 to-transparent border border-primary/35 shadow-inner"
                >
                  <span className="font-display text-4xl font-bold tracking-tight text-primary">
                    PK
                  </span>
                  <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-25 pointer-events-none" style={{ animationDuration: '3s' }} />
                </div>

                <div style={{ transform: 'translateZ(30px)' }}>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
                    PRATIK KHUPSE
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    B.Tech AIML Engineer
                  </p>
                  <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin size={13} className="text-primary shrink-0" />
                    <span>Pune, Maharashtra, India</span>
                  </p>
                </div>

                {/* Quick Stack Badges */}
                <div
                  style={{ transform: 'translateZ(20px)' }}
                  className="mt-6 flex flex-wrap justify-center gap-1.5"
                >
                  {['Python', 'C++', 'PyTorch', 'React', 'DSA'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-elevated border border-border px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors duration-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Status Bar */}
                <div
                  style={{ transform: 'translateZ(20px)' }}
                  className="mt-6 border-t border-border/60 pt-4 flex items-center justify-between text-xs text-muted-foreground"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Zeal College '28
                  </span>
                  <span className="font-mono text-primary">AIML First Year</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
