"use client";

import React, { useState } from "react";

const FREQUENCIES = {
  "240Hz": [14, 28],
  "432Hz": [10, 22, 34],
  "640Hz": [8, 18, 28, 38],
} as const;

type Freq = keyof typeof FREQUENCIES;

export interface CymaticsProps {
  className?: string;
}

/**
 * Acoustic Chladni resonance SVG nodal ring pattern with harmonic presets.
 */
export function Cymatics({ className = "" }: CymaticsProps) {
  const [freq, setFreq] = useState<Freq>("432Hz");
  const rings = FREQUENCIES[freq];

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg viewBox="0 0 100 100" className="h-28 w-28 rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)]" aria-label={`Cymatics ${freq} pattern`}>
        {rings.map((r) => (
          <circle
            key={r}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="var(--mm-accent)"
            strokeWidth="1.3"
            strokeDasharray="3 2"
          />
        ))}
        <circle cx="50" cy="50" r="3" fill="var(--mm-accent)" />
      </svg>

      <div role="group" aria-label="Resonance frequency" className="flex gap-1">
        {(Object.keys(FREQUENCIES) as Freq[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFreq(f)}
            aria-pressed={freq === f}
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] cursor-pointer ${
              freq === f
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
