"use client";

import React, { useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";

export interface DottedGlobeProps {
  className?: string;
}

/**
 * Interactive dotted latitude/longitude globe SVG with play/pause rotation.
 */
export function DottedGlobe({ className = "" }: DottedGlobeProps) {
  const prefersReduced = useReducedMotion();
  const [rotating, setRotating] = useState(true);

  const points = useMemo(() => {
    const out: { x: number; y: number; o: number }[] = [];
    for (let lat = -60; lat <= 60; lat += 20) {
      const r = Math.cos((lat * Math.PI) / 180) * 38;
      const y = 50 + Math.sin((lat * Math.PI) / 180) * 38;
      for (let lon = -75; lon <= 75; lon += 25) {
        const x = 50 + Math.sin((lon * Math.PI) / 180) * r;
        const depth = Math.cos((lon * Math.PI) / 180);
        out.push({
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
          o: Math.round((0.3 + depth * 0.7) * 100) / 100,
        });
      }
    }
    return out;
  }, []);

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 100 100"
        className={`h-28 w-28 ${rotating && !prefersReduced ? "animate-spin" : ""}`}
        style={rotating && !prefersReduced ? { animationDuration: "20s" } : undefined}
        aria-label="Dotted globe"
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="var(--mm-border)" strokeWidth="0.8" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="1.4" fill="var(--mm-accent)" fillOpacity={p.o} />
        ))}
      </svg>
      <button
        type="button"
        onClick={() => setRotating((r) => !r)}
        aria-pressed={rotating}
        className="rounded-full border border-[var(--mm-border)] bg-[var(--mm-bg)] px-3 py-1 font-mono text-[11px] text-[var(--mm-fg)] hover:border-[var(--mm-accent)] cursor-pointer"
      >
        {rotating ? "Pause Globe" : "Rotate Globe"}
      </button>
    </div>
  );
}
