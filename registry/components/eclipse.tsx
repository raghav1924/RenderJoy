"use client";

import React, { useState } from "react";

const PHASES = {
  Partial: 36,
  Totality: 50,
  "Diamond Ring": 44,
} as const;

type EclipsePhase = keyof typeof PHASES;

export interface EclipseProps {
  className?: string;
}

/**
 * SVG solar/lunar corona eclipse with interactive phase presets.
 */
export function Eclipse({ className = "" }: EclipseProps) {
  const [phase, setPhase] = useState<EclipsePhase>("Totality");
  const moonCx = PHASES[phase];

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg viewBox="0 0 100 100" className="h-28 w-28 rounded-xl bg-[#05060a]" aria-label={`Eclipse phase: ${phase}`}>
        <circle cx="50" cy="50" r="24" fill="var(--mm-accent)" fillOpacity="0.32" />
        <circle cx="50" cy="50" r="20" fill="#fef3c7" />
        <circle cx={moonCx} cy="50" r="19.5" fill="#05060a" />
      </svg>

      <div role="group" aria-label="Eclipse phase" className="flex gap-1.5">
        {(Object.keys(PHASES) as EclipsePhase[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPhase(p)}
            aria-pressed={phase === p}
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] cursor-pointer ${
              phase === p
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
