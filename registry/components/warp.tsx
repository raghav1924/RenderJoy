"use client";

import React, { useState } from "react";

const RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export interface WarpProps {
  className?: string;
}

/**
 * Radial hyperspace starfield warp SVG with Sublight/Hyperspace toggle.
 */
export function Warp({ className = "" }: WarpProps) {
  const [hyperspace, setHyperspace] = useState(true);

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-28 w-28 rounded-xl border border-[var(--mm-border)] bg-[#06070c]"
        aria-label={`Warp drive: ${hyperspace ? "Hyperspace" : "Sublight"}`}
      >
        {RAYS.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const r1 = hyperspace ? 10 : 24;
          const r2 = hyperspace ? 46 : 30;
          return (
            <line
              key={deg}
              x1={50 + Math.cos(rad) * r1}
              y1={50 + Math.sin(rad) * r1}
              x2={50 + Math.cos(rad) * r2}
              y2={50 + Math.sin(rad) * r2}
              stroke="var(--mm-accent)"
              strokeWidth={hyperspace ? "1.6" : "2"}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="50" cy="50" r="3" fill="#ffffff" />
      </svg>

      <button
        type="button"
        onClick={() => setHyperspace((h) => !h)}
        aria-pressed={hyperspace}
        className="rounded-full border border-[var(--mm-border)] bg-[var(--mm-bg)] px-3 py-1 font-mono text-[11px] text-[var(--mm-fg)] hover:border-[var(--mm-accent)] cursor-pointer"
      >
        {hyperspace ? "Hyperspace" : "Sublight"}
      </button>
    </div>
  );
}
