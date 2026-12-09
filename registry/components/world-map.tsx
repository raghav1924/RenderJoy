"use client";

import React, { useState } from "react";

const REGIONS = [
  { id: "na", label: "North America", x: 24, y: 38, latency: "14ms", nodes: 18 },
  { id: "eu", label: "Europe", x: 52, y: 32, latency: "21ms", nodes: 14 },
  { id: "apac", label: "Asia Pacific", x: 78, y: 46, latency: "29ms", nodes: 12 },
  { id: "latam", label: "South America", x: 34, y: 68, latency: "36ms", nodes: 6 },
];

export interface WorldMapProps {
  className?: string;
}

/**
 * Interactive SVG regional presence map with selectable edge regions.
 */
export function WorldMap({ className = "" }: WorldMapProps) {
  const [selectedId, setSelectedId] = useState(REGIONS[0].id);
  const active = REGIONS.find((r) => r.id === selectedId) ?? REGIONS[0];

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 text-left ${className}`.trim()}
    >
      <div className="relative h-36 w-full overflow-hidden rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)]">
        <svg viewBox="0 0 200 100" className="h-full w-full opacity-35" aria-hidden="true">
          <path d="M22 25 L55 20 L62 44 L36 52 Z" fill="var(--mm-border)" />
          <path d="M52 54 L70 54 L66 84 L48 76 Z" fill="var(--mm-border)" />
          <path d="M88 20 L122 18 L118 46 L92 44 Z" fill="var(--mm-border)" />
          <path d="M128 24 L176 28 L170 62 L134 56 Z" fill="var(--mm-border)" />
        </svg>

        {REGIONS.map((region) => {
          const isSelected = region.id === active.id;
          return (
            <button
              key={region.id}
              type="button"
              onClick={() => setSelectedId(region.id)}
              aria-label={`Select ${region.label}`}
              aria-pressed={isSelected}
              style={{ left: `${region.x}%`, top: `${region.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full cursor-pointer transition-transform ${
                isSelected
                  ? "scale-125 bg-[var(--mm-accent)] ring-4 ring-[var(--mm-accent)]/25"
                  : "bg-[var(--mm-fg-muted)] hover:scale-110"
              }`}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs">
        <div>
          <p className="font-semibold text-[var(--mm-fg)]">{active.label}</p>
          <p className="font-mono text-[10px] text-[var(--mm-fg-muted)]">
            {active.nodes} active PoPs
          </p>
        </div>
        <span className="rounded-full bg-[var(--mm-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--mm-accent)]">
          {active.latency}
        </span>
      </div>
    </div>
  );
}
