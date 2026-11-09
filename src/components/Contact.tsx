import React, { useState } from 'react';
import { Mail, Send, Copy, Check, MapPin, Sparkles, MessageSquare } from 'lucide-react';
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

    // Fire confetti effect
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#a855f7', '#38bdf8', '#ec4899'],
      });
    } catch {}

    const fullMessage = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    
    // Copy to clipboard as a safe backup
    navigator.clipboard.writeText(fullMessage);
    setCopiedMessage(true);
    setSubmitted(true);

    // Open mail client with pre-filled content
    const mailtoUrl = `mailto:${primaryEmail}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Hello Pratik,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
    )}`;

    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(primaryEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Mail size={13} />
            Let's Connect
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            GET IN TOUCH
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Whether you have an internship opportunity, a project collaboration, or just want to chat about AI/ML.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left: Contact Info & Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-card rounded-3xl p-7 space-y-6">
              <h3 className="font-display text-3xl tracking-wide text-foreground">
                DIRECT CHANNELS
              </h3>

              {/* Email Card with 1-Click Copy */}
              <div className="rounded-2xl border border-border bg-card/60 p-4 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Primary Email
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-primary break-all">
                    {primaryEmail}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-3 py-1.5 text-xs font-bold hover:border-primary hover:text-primary transition-colors shrink-0"
                  >
                    {copiedEmail ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Social links */}
              <div className="space-y-3">
                <a
                  href="https://www.linkedin.com/in/pratik1117"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-border bg-card/60 p-4 transition-all hover:border-primary/50 hover:text-primary"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-2 text-primary">
                      <LinkedInIcon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        LinkedIn
                      </p>
                      <p className="text-sm font-semibold text-foreground">pratik1117</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary">Connect ↗</span>
                </a>

                <a
                  href="https://github.com/pratikpatil1117"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-border bg-card/60 p-4 transition-all hover:border-primary/50 hover:text-primary"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-2 text-primary">
                      <GitHubIcon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        GitHub
                      </p>
                      <p className="text-sm font-semibold text-foreground">pratikpatil1117</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary">Follow ↗</span>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-4 text-muted-foreground">
                  <div className="rounded-xl bg-primary/10 p-2 text-primary">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Base Location
                    </p>
                    <p className="text-sm font-semibold text-foreground">Pune, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-7 sm:p-9">
              <h3 className="font-display text-3xl tracking-wide text-foreground">
                SEND A MESSAGE
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Fills and launches your email client instantly, with a clipboard copy backup so no message is ever lost.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Check size={24} />
                  </div>
                  <h4 className="font-display text-2xl text-foreground">Message Prepared!</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                    Your message has been copied to your clipboard and your mail client has been opened to{' '}
                    <span className="font-bold text-foreground">{primaryEmail}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="mt-1.5 w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@example.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Pratik, I came across your portfolio and wanted to discuss..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-[1.01]"
                  >
                    <Send size={16} />
                    <span>Send Message to Pratik</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
