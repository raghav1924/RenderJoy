"use client";

import React, { useMemo, useState } from "react";

export interface GalaxyProps {
  className?: string;
}

/**
 * Spiral-arm galaxy SVG star cluster with interactive arm-count selector.
 */
export function Galaxy({ className = "" }: GalaxyProps) {
  const [arms, setArms] = useState<2 | 4>(2);

  const stars = useMemo(() => {
    const out: { x: number; y: number; r: number }[] = [];
    for (let arm = 0; arm < arms; arm++) {
      const baseAngle = (arm * Math.PI * 2) / arms;
      for (let i = 1; i <= 10; i++) {
        const radius = i * 3.8;
        const angle = baseAngle + i * 0.42;
        out.push({
          x: Math.round((50 + Math.cos(angle) * radius) * 10) / 10,
          y: Math.round((50 + Math.sin(angle) * radius) * 10) / 10,
          r: i % 3 === 0 ? 1.6 : 1.0,
        });
      }
    }
    return out;
  }, [arms]);

  return (
    <div
      className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 ${className}`.trim()}
    >
      <svg viewBox="0 0 100 100" className="h-28 w-28 rounded-xl border border-[var(--mm-border)] bg-[#060812]" aria-label={`${arms}-arm spiral galaxy`}>
        <circle cx="50" cy="50" r="8" fill="var(--mm-accent)" fillOpacity="0.45" />
        <circle cx="50" cy="50" r="3" fill="#ffffff" />
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="var(--mm-accent)" />
        ))}
      </svg>

      <div role="group" aria-label="Spiral arms" className="flex gap-1.5">
        {([2, 4] as const).map((count) => (
          <button
            key={count}
            type="button"
            onClick={() => setArms(count)}
            aria-pressed={arms === count}
            className={`rounded-full px-3 py-1 font-mono text-[11px] cursor-pointer ${
              arms === count
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {count} Arms
          </button>
        ))}
      </div>
    </div>
  );
}
