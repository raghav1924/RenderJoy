"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const GLYPHS = "01RENDERJOY<>/*+#";

export interface CodeRainProps {
  cols?: number;
  rows?: number;
  className?: string;
}

/**
 * Interactive glyph-rain matrix grid with play/pause and reduced-motion static frame.
 */
export function CodeRain({
  cols = 10,
  rows = 5,
  className = "",
}: CodeRainProps) {
  const prefersReduced = useReducedMotion();
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running || prefersReduced) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 240);
    return () => window.clearInterval(id);
  }, [running, prefersReduced]);

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <div
        role="img"
        aria-label="Code rain visual effect"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        className="grid gap-1 rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)] p-3 font-mono text-[11px]"
      >
        {Array.from({ length: cols * rows }, (_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const head = (c * 2 + tick) % rows;
          const isHead = r === head;
          const char = GLYPHS[(c + r + tick) % GLYPHS.length];
          return (
            <span
              key={idx}
              className={`flex h-4 w-4 items-center justify-center ${
                isHead ? "font-bold text-[var(--mm-accent)]" : "text-[var(--mm-fg-muted)] opacity-50"
              }`}
            >
              {char}
            </span>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setRunning((v) => !v)}
        aria-pressed={running}
        className="rounded-full border border-[var(--mm-border)] bg-[var(--mm-bg)] px-3 py-1 font-mono text-[11px] text-[var(--mm-fg)] hover:border-[var(--mm-accent)] cursor-pointer"
      >
        {running ? "Pause Rain" : "Resume Rain"}
      </button>
    </div>
  );
}
