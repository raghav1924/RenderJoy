"use client";

import React, { useState } from "react";

const CUBES = [
  { id: "c1", label: "North Voxel", x: 50, y: 24 },
  { id: "c2", label: "West Voxel", x: 30, y: 42 },
  { id: "c3", label: "East Voxel", x: 70, y: 42 },
  { id: "c4", label: "Core Voxel", x: 50, y: 58 },
];

export interface VoxelProps {
  className?: string;
}

/**
 * Interactive isometric 3D voxel cube cluster with selectable cube illumination.
 */
export function Voxel({ className = "" }: VoxelProps) {
  const [litIds, setLitIds] = useState<string[]>(["c1", "c4"]);

  const toggleCube = (id: string) => {
    setLitIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg viewBox="0 0 100 84" className="h-24 w-28 rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)]" aria-label="Isometric voxel cluster">
        {CUBES.map((c) => {
          const lit = litIds.includes(c.id);
          return (
            <polygon
              key={c.id}
              points={`${c.x},${c.y - 12} ${c.x + 14},${c.y - 4} ${c.x + 14},${c.y + 10} ${c.x},${c.y + 18} ${c.x - 14},${c.y + 10} ${c.x - 14},${c.y - 4}`}
              fill={lit ? "var(--mm-accent)" : "var(--mm-surface)"}
              fillOpacity={lit ? 0.85 : 1}
              stroke="var(--mm-border)"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      <div className="flex flex-wrap justify-center gap-1">
        {CUBES.map((c) => {
          const lit = litIds.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleCube(c.id)}
              aria-pressed={lit}
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] cursor-pointer ${
                lit
                  ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                  : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
              }`}
            >
              {c.label.split(" ")[0]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
