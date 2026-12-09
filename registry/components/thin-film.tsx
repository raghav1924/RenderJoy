"use client";

import React, { useState } from "react";

const ANGLES = {
  "15°": "linear-gradient(15deg, rgba(56,189,248,0.45), rgba(236,72,153,0.45), rgba(250,204,21,0.35))",
  "45°": "linear-gradient(45deg, rgba(168,85,247,0.5), rgba(45,212,191,0.45), rgba(56,189,248,0.4))",
  "75°": "linear-gradient(75deg, rgba(251,113,133,0.5), rgba(99,102,241,0.45), rgba(52,211,153,0.4))",
} as const;

type Angle = keyof typeof ANGLES;

export interface ThinFilmProps {
  className?: string;
}

/**
 * Iridescent thin-film interference surface with selectable viewing angles.
 */
export function ThinFilm({ className = "" }: ThinFilmProps) {
  const [angle, setAngle] = useState<Angle>("45°");

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 ${className}`.trim()}
    >
      <div
        role="img"
        aria-label={`Thin film interference at ${angle}`}
        style={{ backgroundImage: ANGLES[angle] }}
        className="flex h-28 w-full items-end rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)] p-3"
      >
        <span className="rounded-full bg-[var(--mm-bg)]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--mm-fg)]">
          Incidence: {angle}
        </span>
      </div>

      <div role="group" aria-label="Viewing angle" className="flex justify-center gap-1.5">
        {(Object.keys(ANGLES) as Angle[]).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAngle(a)}
            aria-pressed={angle === a}
            className={`rounded-full px-3 py-1 font-mono text-[11px] cursor-pointer ${
              angle === a
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {a}
          </button>
        ))}
      </div>
    </div>
  );
}
