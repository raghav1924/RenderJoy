import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { RenderJoyWordmark } from "@/components/brand/renderjoy-logo";
import { KineticBrandMark } from "@/components/brand/kinetic-brand-mark";

const FOOTER_GROUPS: Array<{
  heading: string;
  links: Array<{ href: string; label: string; external?: boolean }>;
}> = [
  {
    heading: "Browse",
    links: [
      { href: "/components", label: "All Components" },
      { href: "/themes", label: "29 Themes" },
      { href: "/flow", label: "Flow Kit" },
      { href: "/bench", label: "Bench" },
    ],
  },
  {
    heading: "Docs",
    links: [
      { href: "/docs", label: "Introduction" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/motion", label: "Motion Lab" },
      { href: "/sounds", label: "Sound Lab" },
    ],
  },
  {
    heading: "Pro",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/pricing#license", label: "License Key" },
      { href: "/llms.txt", label: "llms.txt" },
      { href: "/r/registry.json", label: "Registry JSON" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { href: BRAND.githubUrl, label: "GitHub", external: true },
      { href: `${BRAND.githubUrl}/releases`, label: "Changelog", external: true },
      { href: `mailto:hello@renderjoy.dev`, label: "hello@renderjoy.dev", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--ws-border)] bg-[var(--ws-bg)] text-[var(--ws-text-primary)]">
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-16 pb-4 sm:px-8 sm:pt-20">
        {/* Top Row: Left Liquid Glass Identity + Right 4-Column Navigation */}
        <div className="grid gap-12 border-b border-[var(--ws-border-subtle)] pb-14 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 text-[var(--ws-text-primary)]">
              <KineticBrandMark size={24} />
              <RenderJoyWordmark className="text-base" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--ws-text-secondary)]">
              {BRAND.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full liquid-glass-pill px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ws-text-secondary)]">
              <span>{BRAND.name}</span>
              <span>·</span>
              <span>{BRAND.tagline}</span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:justify-items-end"
          >
            {FOOTER_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-3 min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ws-text-muted)]">
                  {group.heading}
                </p>
                <ul className="space-y-2 text-sm text-[var(--ws-text-secondary)]">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                          className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-[var(--ws-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-ring)]"
                        >
                          <span className="truncate">{link.label}</span>
                          {link.href.startsWith("http") && (
                            <ArrowUpRight className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
                          )}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-block rounded-sm transition-colors hover:text-[var(--ws-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-ring)]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Fine Bottom Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-[var(--ws-text-muted)]">
          <span>
            © 2026 {BRAND.name} — {BRAND.tagline}.
          </span>
          <span className="font-mono">
            v{BRAND.version} · {BRAND.registryNamespace}
          </span>
        </div>

        {/* Sculpted Chrome / Liquid Glass Wordmark Signature (Anchored at Bottom Edge) */}
        <div className="relative mt-2 flex items-end justify-center overflow-hidden pt-2">
          <span
            aria-label={BRAND.name}
            className="liquid-glass-chrome-text select-none text-center text-[15vw] font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-[13vw] lg:text-[176px]"
          >
            RENDERJOY
          </span>
        </div>
      </div>

      {/* Subtle Halftone & Specular Glass Horizon Glow Along Lower Edge */}
      <div
        aria-hidden="true"
        data-footer-halftone="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(var(--ws-text-primary)_1px,transparent_1px)] [background-size:10px_10px] opacity-[0.08] [mask-image:linear-gradient(to_top,black_18%,transparent_100%)]"
      />
    </footer>
  );
}
