"use client";

import React, { useState } from "react";

const CELLS = [
  1, 3, 2, 4, 0, 2, 3,
  2, 4, 3, 1, 2, 4, 2,
  0, 2, 4, 3, 3, 1, 4,
];

export interface DitherHeatmapProps {
  className?: string;
}

/**
 * 7x3 dither-shaded activity heatmap grid with selectable cell inspection.
 */
export function DitherHeatmap({ className = "" }: DitherHeatmapProps) {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const level = CELLS[selectedIdx] ?? 0;

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 text-left ${className}`.trim()}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--mm-fg-muted)]">
          21-Day Activity
        </span>
        <span className="font-mono text-[11px] text-[var(--mm-accent)]">
          Day {selectedIdx + 1}: {level * 4} commits
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {CELLS.map((val, idx) => {
          const opacity = val === 0 ? 0.12 : 0.25 + val * 0.18;
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`Day ${idx + 1}: ${val * 4} commits`}
              aria-pressed={isSelected}
              style={{ opacity }}
              className={`h-5 w-full rounded bg-[var(--mm-accent)] cursor-pointer ${
                isSelected ? "ring-2 ring-[var(--mm-fg)]" : ""
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
