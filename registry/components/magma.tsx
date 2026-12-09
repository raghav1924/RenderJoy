"use client";

import React, { useState } from "react";

export interface MagmaProps {
  className?: string;
}

/**
 * Molten lava-fissure surface with interactive thermal presets.
 */
export function Magma({ className = "" }: MagmaProps) {
  const [state, setState] = useState<"Dormant" | "Erupting">("Erupting");

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-[var(--mm-border)] bg-[var(--mm-surface)] p-4 space-y-3 ${className}`.trim()}
    >
      <div
        role="img"
        aria-label={`Magma state: ${state}`}
        style={{
          backgroundImage:
            state === "Erupting"
              ? "radial-gradient(circle at 35% 40%, #f97316 0%, #dc2626 42%, #1c1917 85%)"
              : "radial-gradient(circle at 50% 50%, #9a3412 0%, #451a03 45%, #0c0a09 85%)",
        }}
        className="flex h-28 w-full items-end rounded-xl border border-[var(--mm-border)] p-3"
      >
        <span className="rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
          Thermal: {state}
        </span>
      </div>

      <div role="group" aria-label="Magma thermal state" className="flex justify-center gap-1.5">
        {(["Dormant", "Erupting"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            aria-pressed={state === s}
            className={`rounded-full px-3 py-1 font-mono text-[11px] cursor-pointer ${
              state === s
                ? "bg-[var(--mm-accent)] text-[var(--mm-accent-fg)] font-semibold"
                : "border border-[var(--mm-border)] bg-[var(--mm-bg)] text-[var(--mm-fg-muted)]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
