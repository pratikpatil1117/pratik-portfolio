import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Copy, Check, MapPin, Sparkles, MessageSquare, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './Icons';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const primaryEmail = 'pratikkhupse07@gmail.com';
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert('Please fill out all fields before sending.');
      return;
    }

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#FF6B35', '#FF8557', '#F5F5F5'],
      });
    } catch {}

    const fullMessage = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    navigator.clipboard.writeText(fullMessage);
    setCopiedMessage(true);
    setSubmitted(true);

    const mailtoUrl = `mailto:${primaryEmail}?subject=${encodeURIComponent(
      `Inquiry from ${formData.name} (via Portfolio)`
    )}&body=${encodeURIComponent(
      `Hello Pratik,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`
    )}`;

    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(primaryEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Mail size={13} />
            Direct Communication
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl text-foreground">
            GET IN TOUCH
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-muted-foreground">
            Whether for summer internships, research collaboration, or discussions around machine learning systems.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left: Contact Channels Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-[2rem] p-7 sm:p-8 space-y-7 shadow-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                COMMUNICATION HUB
              </h3>

              {/* Email Card with 1-Click Copy */}
              <div className="rounded-2xl border border-border bg-surface p-4 space-y-2">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                  Primary Inbox
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="font-mono text-[13px] sm:text-sm font-semibold text-primary whitespace-nowrap">
                    {primaryEmail}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex items-center gap-1.5 rounded-xl border border-border bg-elevated px-3 py-1.5 text-xs font-bold hover:border-primary/60 hover:text-primary transition-colors duration-200 shrink-0 active:scale-95"
                  >
                    {copiedEmail ? <Check size={13} className="text-primary" /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-3">
                <a
                  href="https://www.linkedin.com/in/pratik1117"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-4 transition-all duration-200 hover:border-primary/50 hover:bg-elevated/60"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-2.5 text-primary group-hover:scale-110 transition-transform duration-200">
                      <LinkedInIcon size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        LinkedIn Profile
                      </p>
                      <p className="text-sm font-semibold text-foreground">pratik1117</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                </a>

                <a
                  href="https://github.com/pratikpatil1117"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-4 transition-all duration-200 hover:border-primary/50 hover:bg-elevated/60"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-2.5 text-primary group-hover:scale-110 transition-transform duration-200">
                      <GitHubIcon size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        GitHub Workspace
                      </p>
                      <p className="text-sm font-semibold text-foreground">pratikpatil1117</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 text-muted-foreground">
                  <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Base Location
                    </p>
                    <p className="text-sm font-semibold text-foreground">Pune, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Modern Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-[2rem] p-7 sm:p-10 shadow-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                TRANSMIT MESSAGE
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Pre-formats and triggers direct email dispatch, backed by instant clipboard duplication.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="mt-7 rounded-2xl border border-primary/35 bg-primary/10 p-8 text-center space-y-4"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Check size={28} />
                    </div>
                    <h4 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Transmission Prepared!</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                      Your draft has been copied to your clipboard and your native email client has been summoned for{' '}
                      <span className="font-bold text-foreground">{primaryEmail}</span>.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', message: '' });
                      }}
                      className="rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed transition-all duration-200 active:scale-95"
                    >
                      Send Another Transmission
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div>
                      <label className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-foreground placeholder:text-muted-subtle outline-none transition-all duration-200 focus:border-primary focus:ring-1 focus:ring-primary/50"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                        Electronic Mail Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-foreground placeholder:text-muted-subtle outline-none transition-all duration-200 focus:border-primary focus:ring-1 focus:ring-primary/50"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                        Message Content
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Hello Pratik, we reviewed your machine learning projects and would love to connect..."
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-foreground placeholder:text-muted-subtle outline-none transition-all duration-200 focus:border-primary focus:ring-1 focus:ring-primary/50 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary-hover active:bg-primary-pressed hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <Send size={16} />
                      <span>Dispatch Message</span>
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
