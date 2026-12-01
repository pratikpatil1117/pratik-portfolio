import React, { useState, useMemo } from 'react';
import { Terminal, Copy, Check, Sparkles, RefreshCw } from 'lucide-react';

export const PatternPlayground: React.FC = () => {
  const [patternType, setPatternType] = useState<'pyramid' | 'steps' | 'diamond' | 'inverted' | 'hollow'>('pyramid');
  const [rows, setRows] = useState<number>(5);
  const [char, setChar] = useState<string>('*');
  const [copied, setCopied] = useState<boolean>(false);

  const generatedPattern = useMemo(() => {
    const symbol = char.trim() || '*';
    const lines: string[] = [];
    const n = Math.max(1, Math.min(12, rows));

    switch (patternType) {
      case 'pyramid':
        for (let i = 1; i <= n; i++) {
          const spaces = ' '.repeat(n - i);
          const stars = (symbol + ' ').repeat(i).trimEnd();
          lines.push(spaces + stars);
        }
        break;

      case 'steps':
        for (let i = 1; i <= n; i++) {
          lines.push((symbol + ' ').repeat(i).trimEnd());
        }
        break;

      case 'inverted':
        for (let i = n; i >= 1; i--) {
          const spaces = ' '.repeat(n - i);
          const stars = (symbol + ' ').repeat(i).trimEnd();
          lines.push(spaces + stars);
        }
        break;

      case 'diamond':
        // Top half
        for (let i = 1; i <= n; i++) {
          const spaces = ' '.repeat(n - i);
          const stars = (symbol + ' ').repeat(i).trimEnd();
          lines.push(spaces + stars);
        }
        // Bottom half
        for (let i = n - 1; i >= 1; i--) {
          const spaces = ' '.repeat(n - i);
          const stars = (symbol + ' ').repeat(i).trimEnd();
          lines.push(spaces + stars);
        }
        break;

      case 'hollow':
        for (let i = 1; i <= n; i++) {
          let line = '';
          for (let j = 1; j <= n; j++) {
            if (i === 1 || i === n || j === 1 || j === n) {
              line += symbol + ' ';
            } else {
              line += '  ';
            }
          }
          lines.push(line.trimEnd());
        }
        break;

      default:
        break;
    }

    return lines.join('\n');
  }, [patternType, rows, char]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPattern);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2 text-primary font-display text-2xl font-bold tracking-tight">
            <Terminal size={20} />
            <span>C++ Pattern Generator Toy</span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            The quintessential first-year programming lab challenge, rendered real-time in JavaScript.
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-elevated px-3.5 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/60 hover:text-primary"
        >
          {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
          <span>{copied ? 'Copied!' : 'Copy Output'}</span>
        </button>
      </div>

      {/* Controls Bar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Pattern Select */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Shape Style
          </label>
          <select
            value={patternType}
            onChange={(e) => setPatternType(e.target.value as any)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-200 focus:border-primary"
          >
            <option value="pyramid">Pyramid</option>
            <option value="steps">Steps (Half Pyramid)</option>
            <option value="diamond">Diamond</option>
            <option value="inverted">Inverted Pyramid</option>
            <option value="hollow">Hollow Box</option>
          </select>
        </div>

        {/* Rows Input */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Rows Count</span>
            <span className="text-primary font-bold">{rows}</span>
          </div>
          <input
            type="range"
            min="1"
            max="12"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer py-2"
          />
        </div>

        {/* Character Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Print Token
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={2}
              value={char}
              onChange={(e) => setChar(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-center text-sm font-bold text-primary outline-none transition-colors duration-200 focus:border-primary"
              placeholder="*"
            />
            {['*', '#', '0', '▲'].map((quickChar) => (
              <button
                key={quickChar}
                onClick={() => setChar(quickChar)}
                className="rounded-xl border border-border bg-elevated px-3 py-2 text-xs font-mono font-bold hover:border-primary/60 hover:text-primary transition-colors duration-200"
              >
                {quickChar}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Screen Output */}
      <div className="relative">
        <div className="terminal-screen rounded-2xl p-6 overflow-x-auto min-h-[160px] flex items-center justify-center font-mono text-sm leading-relaxed text-primary">
          <pre className="text-center font-bold">{generatedPattern}</pre>
        </div>
      </div>
    </div>
  );
};
