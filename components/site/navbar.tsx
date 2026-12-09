"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Search, Sun, Moon, Monitor, Menu, X, ArrowUpRight } from "lucide-react";
import { RenderJoyWordmark } from "@/components/brand/renderjoy-logo";
import { KineticBrandMark } from "@/components/brand/kinetic-brand-mark";
import { BRAND } from "@/lib/brand";
import { useRenderJoy } from "./providers";
import { cn } from "@/lib/utils";

type AppearanceOption = "light" | "dark" | "system";

const NAV_LINKS = [
  { href: "/components", label: "Components" },
  { href: "/themes", label: "Themes" },
  { href: "/flow", label: "Flow" },
  { href: "/docs/installation", label: "Docs" },
];

const APPEARANCE_OPTIONS: {
  id: AppearanceOption;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { appearance, setAppearance } = useRenderJoy();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const triggerCommandPalette = () => {
    const evt = new KeyboardEvent("keydown", {
      key: "k",
      metaKey: true,
      bubbles: true,
    });
    window.dispatchEvent(evt);
  };

  return (
    <header className="sticky top-0 z-40 w-full pointer-events-none">
      <div className={cn("mx-auto transition-all duration-300 px-3 sm:px-6", scrolled ? "pt-2.5" : "pt-0")}>
        <motion.div
          layout={!prefersReduced}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 360, damping: 32, mass: 0.85 }
          }
          data-scrolled={scrolled ? "true" : "false"}
          className={cn(
            "pointer-events-auto mx-auto flex items-center justify-between gap-3 transition-all duration-300",
            scrolled
              ? "h-11 max-w-[920px] rounded-full px-4 liquid-glass-pill"
              : "h-12 max-w-[1400px] bg-transparent px-2 sm:px-4 border border-transparent"
          )}
        >
          {/* Left: Compact Kinetic M Lockup */}
          <Link
            href="/"
            aria-label={`${BRAND.name} home`}
            className="flex shrink-0 items-center text-[var(--ws-text-primary)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-ring)] rounded-md"
          >
            <span className="inline-flex items-center gap-2">
              <KineticBrandMark size={18} />
              <RenderJoyWordmark className="text-[13px]" />
            </span>
          </Link>

          {/* Center: Compact Transparent / Liquid Glass Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative py-1 text-[12px] tracking-[-0.01em] transition-colors",
                    active
                      ? "font-medium text-[var(--ws-text-primary)]"
                      : "text-[var(--ws-text-secondary)] hover:text-[var(--ws-text-primary)]"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px bg-[var(--ws-text-primary)] transition-transform duration-200 origin-left",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Compact Search + Appearance Switcher + Explore */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={triggerCommandPalette}
              aria-label="Search components (Command K)"
              className="hidden sm:inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--ws-border)]/70 bg-[var(--ws-surface)]/60 px-2.5 text-[11px] text-[var(--ws-text-secondary)] backdrop-blur-md transition-colors hover:border-[var(--ws-border-strong)] hover:text-[var(--ws-text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-ring)]"
            >
              <Search className="h-3 w-3" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="rounded border border-[var(--ws-border)] px-1 py-0.5 font-mono text-[9px] leading-none text-[var(--ws-text-muted)]">
                ⌘K
              </kbd>
            </button>

            {/* Minimal Light / Dark / System Switcher */}
            <div
              role="group"
              aria-label="Website appearance"
              className="inline-flex items-center rounded-full border border-[var(--ws-border)]/70 bg-[var(--ws-surface)]/60 p-0.5 backdrop-blur-md"
            >
              {APPEARANCE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const selected = appearance === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAppearance(opt.id)}
                    aria-label={`${opt.label} appearance`}
                    aria-pressed={selected}
                    title={opt.label}
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-ring)]",
                      selected
                        ? "bg-[var(--ws-text-primary)] text-[var(--ws-bg)]"
                        : "text-[var(--ws-text-secondary)] hover:text-[var(--ws-text-primary)]"
                    )}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <Link
              href="/components"
              className="hidden lg:inline-flex h-7 items-center gap-1 rounded-full bg-[var(--ws-text-primary)] px-3 text-[11px] font-medium text-[var(--ws-bg)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-ring)]"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-7 w-7 items-center justify-center rounded-full border border-[var(--ws-border)] text-[var(--ws-text-primary)] hover:bg-[var(--ws-surface)] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Liquid Glass Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-3 mt-2 rounded-2xl liquid-glass px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-[var(--ws-surface)] font-medium text-[var(--ws-text-primary)]"
                    : "text-[var(--ws-text-secondary)] hover:bg-[var(--ws-surface)] hover:text-[var(--ws-text-primary)]"
                )}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              triggerCommandPalette();
            }}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-[var(--ws-text-secondary)] hover:bg-[var(--ws-surface)] hover:text-[var(--ws-text-primary)] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4" aria-hidden="true" />
              Search library
            </span>
            <span className="font-mono text-[11px] text-[var(--ws-text-muted)]">⌘K</span>
          </button>
        </div>
      )}
    </header>
  );
}
