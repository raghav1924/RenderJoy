"use client";

import React, { useState } from "react";

export interface CausticsProps {
  className?: string;
}

/**
 * SVG water-caustic refraction mesh with interactive intensity preset toggle.
 */
export function Caustics({ className = "" }: CausticsProps) {
  const [mode, setMode] = useState<"Calm" | "Ripple">("Calm");
  const strokeWidth = mode === "Calm" ? 1.2 : 2.4;

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 200 90"
        className="h-28 w-full rounded-xl border border-[var(--mm-border)] bg-[var(--mm-bg)]"
        aria-label={`Caustics refraction: ${mode}`}
      >
        <path
          d="M0 30 Q 40 10, 80 35 T 160 30 T 200 40"
          fill="none"
          stroke="var(--mm-accent)"
          strokeWidth={strokeWidth}
          strokeOpacity="0.8"
        />
        <path
          d="M0 60 Q 50 35, 100 62 T 200 55"
          fill="none"
          stroke="var(--mm-accent)"
          strokeWidth={strokeWidth}
          strokeOpacity="0.45"
        />
        <path
          d="M20 0 Q 70 45, 120 15 T 190 90"
          fill="none"
          stroke="var(--mm-accent)"
          strokeWidth={strokeWidth}
          strokeOpacity="0.35"
        />
      </svg>

      <div role="group" aria-label="Caustic intensity" className="flex justify-center gap-1.5">
        {(["Calm", "Ripple"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={`rounded-full px-3 py-1 font-mono text-[11px] cursor-pointer ${
              mode === m
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
