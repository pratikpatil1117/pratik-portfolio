import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Brain, RefreshCw, Sparkles, Play, Info } from 'lucide-react';

interface Point {
  x: number;
  y: number;
  label: 0 | 1;
}

export const AIMLPlayground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [currentClass, setCurrentClass] = useState<0 | 1>(0);
  const [algorithm, setAlgorithm] = useState<'knn' | 'linear'>('knn');
  const [kNeighbors, setKNeighbors] = useState<number>(3);
  
  // Default sample points
  const [points, setPoints] = useState<Point[]>([
    { x: 70, y: 80, label: 0 },
    { x: 90, y: 110, label: 0 },
    { x: 120, y: 70, label: 0 },
    { x: 140, y: 130, label: 0 },
    { x: 230, y: 180, label: 1 },
    { x: 260, y: 150, label: 1 },
    { x: 280, y: 210, label: 1 },
    { x: 210, y: 220, label: 1 },
  ]);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Compute decision boundary grid if points are available for both classes
    const class0Points = points.filter((p) => p.label === 0);
    const class1Points = points.filter((p) => p.label === 1);

    if (class0Points.length > 0 && class1Points.length > 0) {
      const step = 8; // Resolution of grid
      for (let x = 0; x < width; x += step) {
        for (let y = 0; y < height; y += step) {
          let predictedLabel: 0 | 1 = 0;

          if (algorithm === 'knn') {
            // Calculate distances to all points
            const dists = points.map((p) => ({
              dist: Math.hypot(p.x - x, p.y - y),
              label: p.label,
            }));
            dists.sort((a, b) => a.dist - b.dist);
            const k = Math.min(kNeighbors, dists.length);
            const votes = dists.slice(0, k).reduce((acc, curr) => acc + curr.label, 0);
            predictedLabel = votes >= k / 2 ? 1 : 0;
          } else {
            // Simple centroid linear midpoint
            const c0 = {
              x: class0Points.reduce((s, p) => s + p.x, 0) / class0Points.length,
              y: class0Points.reduce((s, p) => s + p.y, 0) / class0Points.length,
            };
            const c1 = {
              x: class1Points.reduce((s, p) => s + p.x, 0) / class1Points.length,
              y: class1Points.reduce((s, p) => s + p.y, 0) / class1Points.length,
            };
            const d0 = Math.hypot(c0.x - x, c0.y - y);
            const d1 = Math.hypot(c1.x - x, c1.y - y);
            predictedLabel = d1 < d0 ? 1 : 0;
          }

          ctx.fillStyle =
            predictedLabel === 0
              ? 'rgba(255, 107, 53, 0.14)' // Class 0 Electric Orange
              : 'rgba(161, 161, 170, 0.12)'; // Class 1 Titanium Silver
          ctx.fillRect(x, y, step, step);
        }
      }
    }

    // Draw Points
    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 0 ? '#FF6B35' : '#E4E4E7';
      ctx.shadowColor = p.label === 0 ? '#FF6B35' : '#A1A1AA';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#0A0A0B';
      ctx.stroke();
    });
  }, [points, algorithm, kNeighbors]);

  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    setPoints((prev) => [...prev, { x, y, label: currentClass }]);
  };

  const handleClear = () => {
    setPoints([]);
  };

  const loadPreset = () => {
    setPoints([
      { x: 80, y: 90, label: 0 },
      { x: 100, y: 120, label: 0 },
      { x: 130, y: 80, label: 0 },
      { x: 150, y: 140, label: 0 },
      { x: 230, y: 170, label: 1 },
      { x: 260, y: 140, label: 1 },
      { x: 280, y: 200, label: 1 },
      { x: 220, y: 210, label: 1 },
    ]);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2 text-primary font-display text-2xl font-bold tracking-tight">
            <Brain size={22} />
            <span>Interactive Machine Learning Lab</span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Click anywhere inside the 2D plane to place data points and see classification boundaries compute live!
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadPreset}
            className="rounded-full border border-border bg-elevated px-3.5 py-1.5 text-xs font-semibold text-foreground hover:border-primary/60 hover:text-primary transition-all duration-200"
          >
            Reset Preset
          </button>
          <button
            onClick={handleClear}
            className="rounded-full border border-border bg-elevated px-3.5 py-1.5 text-xs font-semibold text-destructive hover:bg-destructive/10 transition-all duration-200"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Control Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Active Class Switcher */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Current Class to Plot
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setCurrentClass(0)}
              className={`flex items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs font-bold transition-all duration-200 ${
                currentClass === 0
                  ? 'bg-primary/15 text-primary border border-primary/45 shadow-sm'
                  : 'bg-elevated border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="h-3 w-3 rounded-full bg-primary shadow-sm" />
              Class A (Orange)
            </button>
            <button
              onClick={() => setCurrentClass(1)}
              className={`flex items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs font-bold transition-all duration-200 ${
                currentClass === 1
                  ? 'bg-elevated text-foreground border border-foreground/40 shadow-sm'
                  : 'bg-elevated/60 border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="h-3 w-3 rounded-full bg-zinc-300 shadow-sm" />
              Class B (Silver)
            </button>
          </div>
        </div>

        {/* Algorithm Select */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Classifier Model
          </label>
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as any)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground outline-none transition-colors duration-200 focus:border-primary"
          >
            <option value="knn">K-Nearest Neighbors (KNN)</option>
            <option value="linear">Centroid Decision Boundary</option>
          </select>
        </div>

        {/* Hyperparameter K */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>K Neighbors</span>
            <span className="text-primary font-bold">{algorithm === 'knn' ? kNeighbors : 'N/A'}</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            step="2"
            disabled={algorithm !== 'knn'}
            value={kNeighbors}
            onChange={(e) => setKNeighbors(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer py-2 disabled:opacity-40"
          />
        </div>
      </div>

      {/* Interactive 2D Canvas */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-[#0A0A0B] flex flex-col items-center">
        <canvas
          ref={canvasRef}
          width={600}
          height={320}
          onClick={handleCanvasClick}
          className="w-full max-w-[600px] h-[280px] sm:h-[320px] cursor-crosshair"
        />

        <div className="w-full bg-card/80 border-t border-border px-4 py-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>💡 Tip: Click anywhere to add training samples</span>
          <span className="font-mono text-primary">Samples: {points.length} points</span>
        </div>
      </div>
    </div>
  );
};
