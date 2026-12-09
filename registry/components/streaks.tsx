"use client";

import React, { useState } from "react";

export interface StreaksProps {
  className?: string;
}

/**
 * High-velocity diagonal light streaks SVG stage with Warp/Cruise toggle.
 */
export function Streaks({ className = "" }: StreaksProps) {
  const [warp, setWarp] = useState(false);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 200 90"
        className="h-28 w-full rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)]"
        aria-label={`Light streaks mode: ${warp ? "Warp" : "Cruise"}`}
      >
        {[18, 36, 54, 72].map((y, i) => (
          <line
            key={y}
            x1={warp ? 10 + i * 8 : 30 + i * 12}
            y1={y}
            x2={warp ? 190 : 140 + i * 10}
            y2={y - 12}
            stroke="var(--mm-accent)"
            strokeWidth={warp ? "2.6" : "1.5"}
            strokeOpacity={0.4 + i * 0.15}
            strokeLinecap="round"
          />
        ))}
      </svg>

      <button
        type="button"
        onClick={() => setWarp((w) => !w)}
        aria-pressed={warp}
        className="rounded-full border border-[var(--mm-border)] bg-[var(--mm-bg)] px-3 py-1 font-mono text-[11px] text-[var(--mm-fg)] hover:border-[var(--mm-accent)] cursor-pointer"
      >
        Mode: {warp ? "Warp" : "Cruise"}
      </button>
    </div>
  );
}
