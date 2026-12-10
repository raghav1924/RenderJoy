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
      {/* Ambient Optical Prism Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_70%_55%_at_50%_100%,rgba(56,189,248,0.16),rgba(168,85,247,0.08),transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-14 pb-6 sm:px-8 sm:pt-16 space-y-10">
        {/* Liquid Glass Spatial Dock Panel */}
        <div className="liquid-glass rounded-[28px] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 text-[var(--ws-text-primary)]">
                  <KineticBrandMark size={24} />
                  <RenderJoyWordmark className="text-base" />
                </div>
                <span className="liquid-glass-pill px-2.5 py-0.5 font-mono text-[10px] text-[var(--ws-text-secondary)]">
                  v{BRAND.version}
                </span>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-[var(--ws-text-secondary)]">
                {BRAND.description}
              </p>

              <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--ws-border)] bg-[var(--ws-bg)]/60 px-3 py-2 font-mono text-[11px] text-[var(--ws-text-primary)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>npx shadcn@latest add @renderjoy/ripple-button</span>
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7 lg:justify-items-end"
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
        </div>

        {/* Refractive Translucent Liquid Glass Signature */}
        <div className="relative flex flex-col items-center gap-3 overflow-hidden pt-2 text-center">
          <span
            aria-label={BRAND.name}
            className="liquid-glass-wordmark select-none text-[13vw] font-black uppercase leading-[0.86] tracking-[-0.05em] sm:text-[11vw] lg:text-[148px]"
          >
            RENDERJOY
          </span>
          <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-[var(--ws-border-subtle)] pt-4 text-xs text-[var(--ws-text-muted)]">
            <span>© 2026 {BRAND.name} — {BRAND.tagline}.</span>
            <span className="font-mono">{BRAND.registryNamespace} · 162 Components</span>
          </div>
        </div>
      </div>

      {/* Subtle Halftone Horizon Texture */}
      <div
        aria-hidden="true"
        data-footer-halftone="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(var(--ws-text-primary)_1px,transparent_1px)] [background-size:10px_10px] opacity-[0.06] [mask-image:linear-gradient(to_top,black_18%,transparent_100%)]"
      />
    </footer>
  );
}
