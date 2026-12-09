"use client";

import React, { useId, useState } from "react";

const WEDGES = [
  { id: "react", label: "React 19", value: 55, opacity: 0.95 },
  { id: "webgl", label: "WebGL", value: 25, opacity: 0.6 },
  { id: "audio", label: "Web Audio", value: 20, opacity: 0.35 },
];

export interface DitherPieProps {
  className?: string;
}

/**
 * Halftone dither-patterned SVG pie chart with interactive wedge selection.
 */
export function DitherPie({ className = "" }: DitherPieProps) {
  const patternId = useId();
  const [selectedId, setSelectedId] = useState(WEDGES[0].id);
  const active = WEDGES.find((w) => w.id === selectedId) ?? WEDGES[0];

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg viewBox="0 0 80 80" className="h-24 w-24 shrink-0 -rotate-90" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="3.5" height="3.5" patternUnits="userSpaceOnUse">
            <circle cx="1.4" cy="1.4" r="0.85" fill="var(--mm-accent)" />
          </pattern>
        </defs>
        {WEDGES.map((wedge) => {
          const len = (wedge.value / 100) * circumference;
          const dashOffset = -offset;
          offset += len;
          const isSelected = wedge.id === active.id;
          return (
            <circle
              key={wedge.id}
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={`url(#${patternId})`}
              strokeOpacity={isSelected ? 1 : wedge.opacity}
              strokeWidth="40"
              strokeDasharray={`${len} ${circumference - len}`}
              strokeDashoffset={dashOffset}
            />
          );
        })}
      </svg>

      <div className="flex flex-col gap-1.5 min-w-[130px]">
        {WEDGES.map((wedge) => (
          <button
            key={wedge.id}
            type="button"
            onClick={() => setSelectedId(wedge.id)}
            aria-pressed={wedge.id === active.id}
            className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1 text-xs cursor-pointer ${
              wedge.id === active.id
                ? "border-[var(--mm-accent)] bg-[var(--mm-bg)] font-semibold text-[var(--mm-fg)]"
                : "border-[var(--mm-border)] text-[var(--mm-fg-muted)]"
            }`}
          >
            <span>{wedge.label}</span>
            <span className="font-mono tabular-nums">{wedge.value}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}
