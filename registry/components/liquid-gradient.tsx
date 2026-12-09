"use client";

import React, { useState } from "react";

const MOODS = {
  Aurora: "radial-gradient(circle at 25% 30%, #38bdf8 0%, transparent 55%), radial-gradient(circle at 75% 70%, #a855f7 0%, transparent 55%)",
  Solar: "radial-gradient(circle at 30% 35%, #fb7185 0%, transparent 55%), radial-gradient(circle at 75% 65%, #f59e0b 0%, transparent 55%)",
  Cobalt: "radial-gradient(circle at 25% 65%, #2563eb 0%, transparent 55%), radial-gradient(circle at 75% 30%, #2dd4bf 0%, transparent 55%)",
} as const;

type Mood = keyof typeof MOODS;

export interface LiquidGradientProps {
  className?: string;
}

/**
 * Multi-blob ambient mesh gradient stage with interactive palette moods.
 */
export function LiquidGradient({ className = "" }: LiquidGradientProps) {
  const [mood, setMood] = useState<Mood>("Aurora");

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 ${className}`.trim()}
    >
      <div
        role="img"
        aria-label={`${mood} liquid gradient`}
        style={{ backgroundImage: MOODS[mood] }}
        className="flex h-32 w-full items-end rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)] p-3"
      >
        <span className="rounded-full bg-[var(--mm-bg)]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--mm-fg)]">
          {mood} Mesh
        </span>
      </div>

      <div role="group" aria-label="Gradient mood" className="flex justify-center gap-1.5">
        {(Object.keys(MOODS) as Mood[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMood(m)}
            aria-pressed={mood === m}
            className={`rounded-full px-3 py-1 font-mono text-[11px] cursor-pointer ${
              mood === m
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
