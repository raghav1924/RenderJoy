"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";

export interface InfiniteGalleryCard {
  slug: string;
  title: string;
  category: string;
  accent: string;
  preview: React.ReactNode;
}

const GALLERY_CARDS: InfiniteGalleryCard[] = [
  {
    slug: "galaxy",
    title: "Galaxy",
    category: "Backgrounds",
    accent: "from-slate-900 via-indigo-950 to-black text-white",
    preview: (
      <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[#060812]">
        <div className="h-20 w-20 rounded-full bg-radial from-amber-200/80 via-sky-400/30 to-transparent blur-[1px]" />
      </div>
    ),
  },
  {
    slug: "warp",
    title: "Warp",
    category: "Backgrounds",
    accent: "from-slate-950 to-blue-950 text-white",
    preview: (
      <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[conic-gradient(from_0deg,#38bdf8,#0f172a,#f43f5e,#fbbf24,#38bdf8)]">
        <div className="h-6 w-6 rounded-full bg-white shadow-[0_0_24px_#ffffff]" />
      </div>
    ),
  },
  {
    slug: "bento-1",
    title: "Bento Highlight Grid",
    category: "Blocks",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="grid h-36 w-full grid-cols-3 gap-1.5 rounded-xl bg-[var(--ws-bg)]/70 p-2.5">
        <div className="col-span-2 rounded-lg bg-gradient-to-br from-sky-500/30 to-indigo-500/20" />
        <div className="rounded-lg bg-gradient-to-br from-rose-500/30 to-amber-500/20" />
        <div className="rounded-lg bg-gradient-to-br from-emerald-500/30 to-teal-500/20" />
        <div className="col-span-2 rounded-lg bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20" />
      </div>
    ),
  },
  {
    slug: "pricing-1",
    title: "Pricing Tier Card",
    category: "Blocks",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="grid h-36 w-full grid-cols-2 gap-2 rounded-xl bg-[var(--ws-bg)]/70 p-3">
        <div className="flex flex-col justify-between rounded-lg border border-[var(--ws-border)] p-2">
          <span className="font-mono text-[10px] text-[var(--ws-text-muted)]">Solo</span>
          <span className="font-mono text-base font-bold">$79</span>
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-sky-500/40 bg-sky-500/10 p-2">
          <span className="font-mono text-[10px] text-sky-500">Team</span>
          <span className="font-mono text-base font-bold">$249</span>
        </div>
      </div>
    ),
  },
  {
    slug: "dither-gauge",
    title: "Dither Gauge",
    category: "Data Viz",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="flex h-36 w-full flex-col items-center justify-center gap-1 rounded-xl bg-[var(--ws-bg)]/70 p-3">
        <div className="h-12 w-24 rounded-t-full border-4 border-b-0 border-emerald-500/70" />
        <span className="font-mono text-sm font-bold">76%</span>
      </div>
    ),
  },
  {
    slug: "split-flap-board",
    title: "Split-Flap Board",
    category: "Typography",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="flex h-36 w-full items-center justify-center gap-1 rounded-xl bg-[var(--ws-bg)]/70 p-3">
        {["R", "J", "O", "Y"].map((c) => (
          <span
            key={c}
            className="flex h-10 w-8 items-center justify-center rounded-md border border-[var(--ws-border)] bg-[var(--ws-surface)] font-mono text-sm font-bold"
          >
            {c}
          </span>
        ))}
      </div>
    ),
  },
  {
    slug: "eclipse",
    title: "Eclipse",
    category: "Backgrounds",
    accent: "from-slate-950 to-black text-white",
    preview: (
      <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[#05060a]">
        <div className="relative h-16 w-16 rounded-full bg-amber-100 shadow-[0_0_30px_rgba(251,191,36,0.45)]">
          <div className="absolute inset-0.5 rounded-full bg-[#05060a]" />
        </div>
      </div>
    ),
  },
  {
    slug: "liquid-gradient",
    title: "Liquid Gradient",
    category: "Backgrounds",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div
        className="h-36 w-full rounded-xl"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 35%, rgba(56,189,248,0.65), transparent 55%), radial-gradient(circle at 75% 70%, rgba(168,85,247,0.65), transparent 55%)",
        }}
      />
    ),
  },
  {
    slug: "radar-sweep",
    title: "Radar Sweep",
    category: "Blocks",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[var(--ws-bg)]/70">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/40">
          <div className="h-10 w-10 rounded-full border border-emerald-500/60" />
        </div>
      </div>
    ),
  },
  {
    slug: "ferrofluid",
    title: "Ferrofluid",
    category: "Backgrounds",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[var(--ws-bg)]/70">
        <div className="h-14 w-14 rotate-45 rounded-2xl bg-[var(--ws-text-primary)] shadow-[0_0_20px_rgba(56,189,248,0.35)]" />
      </div>
    ),
  },
  {
    slug: "cta-1",
    title: "CTA Banner",
    category: "Blocks",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div className="flex h-36 w-full items-center justify-between gap-2 rounded-xl bg-[var(--ws-bg)]/70 p-4">
        <span className="text-xs font-semibold">Zero Lock-In</span>
        <span className="rounded-full bg-[var(--ws-text-primary)] px-2.5 py-1 font-mono text-[10px] text-[var(--ws-bg)]">
          Copy CLI
        </span>
      </div>
    ),
  },
  {
    slug: "thin-film",
    title: "Thin Film",
    category: "Backgrounds",
    accent: "from-white/60 to-slate-100/50",
    preview: (
      <div
        className="h-36 w-full rounded-xl"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(56,189,248,0.5), rgba(236,72,153,0.45), rgba(250,204,21,0.4))",
        }}
      />
    ),
  },
];

export interface InfiniteScrollGalleryProps {
  cards?: InfiniteGalleryCard[];
  className?: string;
}

/**
 * 2D infinite-wrapping, drag- and scroll-reactive multi-column component showcase
 * inspired by spatial gallery canvases, with 4-edge vignette fade and Liquid Glass cards.
 */
export function InfiniteScrollGallery({
  cards = GALLERY_CARDS,
  className = "",
}: InfiniteScrollGalleryProps) {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    if (prefersReduced || paused) return;
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setOffset((prev) => ({
        x: (prev.x - dt * 26) % 1280,
        y: (prev.y - dt * 14) % 720,
      }));
      raf = window.requestAnimationFrame(step);
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [prefersReduced, paused]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setOffset((prev) => ({
      x: (prev.x + dx) % 1280,
      y: (prev.y + dy) % 720,
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const cols = 4;
  const colWidth = 320;
  const rowHeight = 240;

  return (
    <section
      aria-label="Infinite 2D component canvas"
      className={`relative py-12 sm:py-16 ${className}`.trim()}
    >
      <div className="mx-auto mb-6 flex max-w-[1400px] flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ws-text-muted)]">
            Infinite 2D Canvas
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ws-text-primary)] sm:text-3xl">
            Drag or scroll through 162+ live specimens.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="liquid-glass-pill px-4 py-1.5 font-mono text-[11px] font-medium text-[var(--ws-text-primary)] cursor-pointer"
        >
          {paused ? "Resume Canvas" : "Pause Canvas"}
        </button>
      </div>

      {prefersReduced ? (
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
          {cards.slice(0, 8).map((card) => (
            <Link
              key={card.slug}
              href={`/components/${card.slug}`}
              className="liquid-glass flex flex-col gap-3 rounded-2xl p-4"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ws-text-secondary)]">
                <span>{card.title}</span>
                <span>{card.category}</span>
              </div>
              {card.preview}
            </Link>
          ))}
        </div>
      ) : (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onWheel={(e) => {
            setOffset((prev) => ({
              x: (prev.x - e.deltaX * 0.45) % 1280,
              y: (prev.y - e.deltaY * 0.35) % 720,
            }));
          }}
          className="relative h-[520px] w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
          <div className="relative h-full w-full">
            {cards.map((card, i) => {
              const col = i % cols;
              const row = Math.floor(i / cols);
              const staggerY = col % 2 === 1 ? 110 : 0;
              const totalW = cols * colWidth;
              const totalH = Math.ceil(cards.length / cols) * rowHeight;
              const rawX = (col * colWidth + offset.x + totalW * 2) % totalW;
              const rawY = (row * rowHeight + staggerY + offset.y + totalH * 2) % totalH;
              const x = rawX - 80;
              const y = rawY - 60;

              return (
                <Link
                  key={card.slug}
                  href={`/components/${card.slug}`}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0)`,
                    width: 296,
                  }}
                  className="liquid-glass absolute top-0 left-0 flex flex-col gap-2.5 rounded-2xl p-3.5 transition-shadow hover:shadow-lg"
                >
                  <div className="flex items-center justify-between text-[11px] font-medium text-[var(--ws-text-secondary)]">
                    <span className="text-[var(--ws-text-primary)]">{card.title}</span>
                    <span className="font-mono text-[10px] opacity-75">{card.category}</span>
                  </div>
                  {card.preview}
                </Link>
              );
            })}
          </div>

          {/* 4-Edge Soft Vignette Fade into --ws-bg */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, var(--ws-bg) 0%, transparent 14%, transparent 84%, var(--ws-bg) 100%), linear-gradient(to right, var(--ws-bg) 0%, transparent 10%, transparent 90%, var(--ws-bg) 100%)",
            }}
          />
        </div>
      )}
    </section>
  );
}
