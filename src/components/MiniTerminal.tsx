import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Sparkles } from 'lucide-react';

interface TerminalMessage {
  kind: 'in' | 'out';
  text: string;
}

export const MiniTerminal: React.FC = () => {
  const [messages, setMessages] = useState<TerminalMessage[]>([
    { kind: 'out', text: "Welcome to pratik@portfolio v2.4 (x86_64-pc-linux-gnu)" },
    { kind: 'out', text: "Type 'help' to inspect commands, or click any chip below." },
  ]);
  const [inputVal, setInputVal] = useState<string>('');
  const screenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight;
    }
  }, [messages]);

  const commandRegistry: Record<string, string[]> = {
    help: [
      'AVAILABLE SYSTEM COMMANDS:',
      '  about       - Summary biography & objective',
      '  skills      - Technical proficiency & frameworks',
      '  education   - Academic qualifications & college info',
      '  projects    - Active codebases and live prototypes',
      '  contact     - Direct contact channels & social links',
      '  neofetch    - System hardware and environment summary',
      '  matrix      - Stream data feed simulation',
      '  sudo        - Request elevated root privileges',
      '  clear       - Wipe terminal buffer',
    ],
    about: [
      'PRATIK KHUPSE',
      'B.Tech AIML Undergraduate @ Zeal College of Engineering & Research, Pune.',
      'Core interest: Bridging algorithmic theory, deep learning models, and modern web UX.',
    ],
    skills: [
      'Languages : Python (ML/Scripting), C++ (DSA/Algorithms), JavaScript, SQL',
      'AI / ML   : NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch',
      'Tools     : Git, Jupyter Notebooks, VS Code, Linux, Docker',
    ],
    education: [
      '1. B.Tech AIML (First Year) -> Zeal College of Engineering & Research, Narhe, Pune',
      '2. Class XII (HSC)          -> 81.4%',
      '3. Class X (SSC)            -> 84.2%',
    ],
    projects: [
      '1. Portfolio Website       -> Dark glassmorphism + interactive AI lab (This site)',
      '2. Pattern & ML Playground -> Interactive 2D Decision Boundary & C++ star lab',
      '3. Neural Note Synthesizer -> Deep learning lecture note extraction pipeline (In progress)',
    ],
    contact: [
      'Email    : pratikkhupse07@gmail.com',
      'LinkedIn : linkedin.com/in/pratik1117',
      'GitHub   : github.com/pratikpatil1117',
    ],
    sudo: [
      'pratik@portfolio: user is not in the sudoers file. This incident will be reported to Pratik.',
    ],
    matrix: [
      '01000001 01001001 01001101 01001100',
      'Wake up, Neo... The Matrix has you.',
      'Follow the white rabbit. 🐇',
      'AIML neural layers initialized at 100%.',
    ],
    neofetch: [
      '       /\\          pratik@portfolio-core',
      '      /  \\         ---------------------',
      '     /\\   \\        OS: Ubuntu 24.04 LTS (AIML Kernel 6.8)',
      '    /      \\       Host: Zeal College Engineering Workstation',
      '   /   ,,   \\      Kernel: 6.8.0-45-generic',
      '  /   |  |  -\\     Uptime: 1st Year Undergrad',
      ' /_-``    ``-_\\    Shell: bash 5.2.21',
      '                   DE: React + Tailwind Glass',
      '                   Memory: 16384MiB / 32768MiB',
    ],
  };

  const handleCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    const nextMessages: TerminalMessage[] = [
      ...messages,
      { kind: 'in', text: cmd },
    ];

    if (cmd === 'clear') {
      setMessages([]);
      setInputVal('');
      return;
    }

    const output = commandRegistry[cmd];
    if (output) {
      output.forEach((line) => {
        nextMessages.push({ kind: 'out', text: line });
      });
    } else {
      nextMessages.push({
        kind: 'out',
        text: `zsh: command not found: '${cmd}'. Type 'help' for available commands.`,
      });
    }

    setMessages(nextMessages);
    setInputVal('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(inputVal);
  };

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <TerminalIcon size={13} />
            Command Line Interface
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            MINI TERMINAL
          </h2>
          <p className="max-w-xl text-muted-foreground">
            A tiny sandbox terminal for command-line enthusiasts. Type commands or click the chips below.
          </p>
        </div>

        {/* Suggestion Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {['help', 'about', 'skills', 'education', 'projects', 'neofetch', 'matrix', 'contact', 'clear'].map(
            (chip) => (
              <button
                key={chip}
                onClick={() => handleCommand(chip)}
                className="chip rounded-full px-3.5 py-1.5 text-xs font-mono font-medium hover:border-primary hover:text-primary transition-colors"
              >
                ${' '}
                <span className="text-primary font-bold">{chip}</span>
              </button>
            )
          )}
        </div>

        {/* Terminal Window */}
        <div className="glass-card mt-6 overflow-hidden rounded-3xl border border-border/80 shadow-2xl">
          {/* Top Title Bar */}
          <div className="flex items-center justify-between border-b border-border/60 bg-card/60 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs font-medium text-muted-foreground">
                pratik@portfolio: ~ (bash)
              </span>
            </div>

            <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">
              UTF-8 · Interactive
            </span>
          </div>

          {/* Screen Output */}
          <div
            ref={screenRef}
            className="terminal-screen h-80 overflow-y-auto p-6 font-mono text-xs sm:text-sm leading-relaxed"
          >
            {messages.map((msg, i) => (
              <div key={i} className="mb-1.5">
                {msg.kind === 'in' ? (
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <span>pratik@portfolio:~$</span>
                    <span>{msg.text}</span>
                  </div>
                ) : (
                  <p className="text-muted-foreground whitespace-pre-wrap">{msg.text}</p>
                )}
              </div>
            ))}

            {/* Input Line */}
            <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2 text-primary">
              <span className="font-bold">pratik@portfolio:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type a command... (e.g. 'help')"
                aria-label="Terminal input"
                className="flex-1 bg-transparent text-foreground outline-none font-mono"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
