"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";

export interface MarqueeShowcaseItem {
  slug: string;
  title: string;
  category: string;
  tagline: string;
}

const DEFAULT_ITEMS: MarqueeShowcaseItem[] = [
  { slug: "ripple-button", title: "Ripple Button", category: "Buttons", tagline: "Pointer-origin radial spring" },
  { slug: "logo-flare", title: "Logo Flare", category: "Backgrounds", tagline: "Volumetric WebGL flare shader" },
  { slug: "physical-knob", title: "Physical Knob", category: "Controls", tagline: "Rotary tactile dial with detents" },
  { slug: "split-flap-board", title: "Split-Flap Board", category: "Typography", tagline: "Mechanical departure tiles" },
  { slug: "dither-gauge", title: "Dither Gauge", category: "Data Viz", tagline: "Halftone SVG meter arc" },
  { slug: "swipe-card-deck", title: "Swipe Card Deck", category: "Media", tagline: "Physics-backed card stack" },
  { slug: "thinking-loader", title: "Thinking Loader", category: "AI", tagline: "Multi-stage agent status" },
  { slug: "eclipse", title: "Eclipse", category: "Backgrounds", tagline: "Corona phase shader scene" },
];

export interface InfiniteComponentMarqueeProps {
  items?: MarqueeShowcaseItem[];
  className?: string;
}

/**
 * Dual-track infinite scrolling component showcase with pause toggle and reduced-motion grid fallback.
 */
export function InfiniteComponentMarquee({
  items = DEFAULT_ITEMS,
  className = "",
}: InfiniteComponentMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const rowA = [...items, ...items];
  const reversed = [...items].reverse();
  const rowB = [...reversed, ...reversed];

  return (
    <section
      aria-label="Infinite component showcase"
      className={`relative overflow-hidden py-10 sm:py-14 ${className}`.trim()}
    >
      <div className="mx-auto mb-6 flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ws-text-muted)]">
            Live Component Stream
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--ws-text-primary)] sm:text-2xl">
            Every interaction, in continuous motion.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="liquid-glass-pill px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--ws-text-primary)] hover:opacity-90 cursor-pointer"
        >
          {paused ? "Resume Stream" : "Pause Stream"}
        </button>
      </div>

      {prefersReduced ? (
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-3 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
          {items.map((item) => (
            <MarqueeCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div
              style={{
                animation: "rj-marquee-left 36s linear infinite",
                animationPlayState: paused ? "paused" : "running",
              }}
              className="flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused]"
            >
              {rowA.map((item, idx) => (
                <MarqueeCard key={`${item.slug}-a-${idx}`} item={item} />
              ))}
            </div>
          </div>

          <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div
              style={{
                animation: "rj-marquee-right 40s linear infinite",
                animationPlayState: paused ? "paused" : "running",
              }}
              className="flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused]"
            >
              {rowB.map((item, idx) => (
                <MarqueeCard key={`${item.slug}-b-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes rj-marquee-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes rj-marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </section>
  );
}

function MarqueeCard({ item }: { item: MarqueeShowcaseItem }) {
  return (
    <Link
      href={`/components/${item.slug}`}
      className="liquid-glass flex w-[250px] shrink-0 flex-col justify-between gap-3 rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border border-[var(--ws-border)] bg-[var(--ws-bg)]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ws-text-secondary)]">
          {item.category}
        </span>
        <span className="font-mono text-[10px] text-[var(--ws-text-muted)]">Live →</span>
      </div>
      <div>
        <p className="text-sm font-semibold tracking-tight text-[var(--ws-text-primary)]">
          {item.title}
        </p>
        <p className="mt-1 text-xs text-[var(--ws-text-secondary)]">{item.tagline}</p>
      </div>
    </Link>
  );
}
