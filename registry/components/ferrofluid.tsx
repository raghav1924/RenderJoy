"use client";

import React, { useState } from "react";
import { useReducedMotion } from "motion/react";

export interface FerrofluidProps {
  className?: string;
}

/**
 * Magnetic ferrofluid SVG cluster with interactive Attract/Repel polarity toggle.
 */
export function Ferrofluid({ className = "" }: FerrofluidProps) {
  const prefersReduced = useReducedMotion();
  const [polarity, setPolarity] = useState<"Attract" | "Repel">("Attract");
  const spikeScale = polarity === "Attract" ? 1 : 0.72;

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg viewBox="0 0 100 100" className="h-28 w-28 rounded-xl bg-[var(--mm-bg)]" aria-label={`Ferrofluid polarity: ${polarity}`}>
        <g
          transform={`translate(50 50) scale(${spikeScale}) translate(-50 -50)`}
          style={{ transition: prefersReduced ? "none" : "transform 280ms ease" }}
        >
          <polygon
            points="50,12 58,34 82,28 66,48 88,62 62,64 68,86 50,70 32,86 38,64 12,62 34,48 18,28 42,34"
            fill="var(--mm-fg)"
            stroke="var(--mm-accent)"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="14" fill="var(--mm-accent)" fillOpacity="0.35" />
        </g>
      </svg>

      <div role="group" aria-label="Magnetic polarity" className="flex gap-1.5">
        {(["Attract", "Repel"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPolarity(p)}
            aria-pressed={polarity === p}
            className={`rounded-full px-3 py-1 font-mono text-[11px] cursor-pointer ${
              polarity === p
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
