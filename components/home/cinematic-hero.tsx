"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowDown, Workflow } from "lucide-react";
import { HeroOpticalWebGL } from "@/components/home/hero-optical-webgl";
import { KineticBrandMark } from "@/components/brand/kinetic-brand-mark";
import { CATALOG_ITEMS } from "@/lib/catalog";
import { BRAND } from "@/lib/brand";
import { useRenderJoy } from "@/components/site/providers";

const IMPLEMENTED_COUNT = CATALOG_ITEMS.filter((c) => c.status === "implemented").length;

export function CinematicHero() {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { resolvedAppearance } = useRenderJoy();

  const [scrollVal, setScrollVal] = useState(0);
  const [pointerCoords, setPointerCoords] = useState({ x: 0, y: 0 });

  // Scroll-driven 4-stage progression
  const { scrollYProgress } = useScroll({
    target: scrollWrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollVal(latest);
  });

  const silkScale = useTransform(scrollYProgress, [0, 0.45, 0.9], [1, 1.04, 0.98]);
  const headlineY = useTransform(scrollYProgress, [0, 0.5, 0.95], [0, -18, -36]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.72, 0.98], [1, 1, 0.35]);

  useEffect(() => {
    if (prefersReduced) {
      setPointerCoords({ x: 0, y: 0 });
    }
  }, [prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === "touch" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerCoords({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointerCoords({ x: 0, y: 0 });
  };

  return (
    <div
      ref={scrollWrapperRef}
      data-hero-scroll-stage={
        scrollVal < 0.25
          ? "reveal"
          : scrollVal < 0.55
            ? "formation"
            : scrollVal < 0.85
              ? "exhibition"
              : "transition"
      }
      className={prefersReduced ? "relative" : "relative lg:h-[140vh]"}
    >
      <section
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={
          prefersReduced
            ? "relative isolate flex min-h-[calc(100svh-48px)] flex-col items-center justify-center overflow-hidden border-b border-[var(--ws-border)] px-4 py-10 sm:px-6"
            : "relative isolate flex min-h-[calc(100svh-48px)] lg:sticky lg:top-0 lg:h-svh flex-col items-center justify-center overflow-hidden border-b border-[var(--ws-border)] px-4 py-10 sm:px-6"
        }
      >
        {/* Clear, unobstructed Fluted Glass WebGL background (no blur, no opaque scrim) */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { scale: silkScale }}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <HeroOpticalWebGL
            dark={resolvedAppearance === "dark"}
            pointerX={prefersReduced ? 0 : pointerCoords.x}
            pointerY={prefersReduced ? 0 : pointerCoords.y}
          />
        </motion.div>

        <div className="relative mx-auto w-full max-w-[1100px]">
          <motion.div
            style={prefersReduced ? undefined : { y: headlineY, opacity: headlineOpacity }}
            className="relative z-10 mx-auto max-w-2xl py-6 text-center space-y-6"
          >
            {/* Large, sculptural Titanium & Black Metallic Shine Mark — directly on Fluted Glass (no app-icon box) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <div
                data-hero-brand-medallion="true"
                className="relative flex items-center justify-center"
              >
                <KineticBrandMark
                  size={140}
                  variant="titanium"
                  className="relative z-10"
                />
              </div>

              <p className="liquid-glass-pill px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ws-text-secondary)]">
                {BRAND.name} · {IMPLEMENTED_COUNT} Components · 58 Theme Variants · Flow
              </p>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-semibold tracking-[-0.04em] text-[var(--ws-text-primary)] sm:text-6xl lg:text-[72px] lg:leading-[1.03]"
            >
              Interfaces should feel alive.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-xl text-base leading-relaxed text-[var(--ws-text-secondary)] sm:text-lg"
            >
              An expressive collection of React components, motion and interactions
              for the modern web.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <Link
                href="/components"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ws-text-primary)] px-6 text-sm font-medium text-[var(--ws-bg)] shadow-sm transition-opacity hover:opacity-90"
              >
                Explore Components
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/themes"
                className="liquid-glass-pill inline-flex h-11 items-center gap-2 px-6 text-sm font-medium text-[var(--ws-text-primary)] transition-transform hover:-translate-y-0.5"
              >
                Discover Themes
              </Link>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="pt-1"
            >
              <Link
                href="/flow"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ws-text-secondary)] hover:text-[var(--ws-text-primary)] transition-colors"
              >
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Discover RenderJoy Flow →</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#exhibition"
          aria-label="Scroll to product exhibition"
          className="mt-6 inline-flex items-center gap-1.5 text-xs text-[var(--ws-text-muted)] hover:text-[var(--ws-text-primary)] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
