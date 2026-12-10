import type { Metadata } from "next";
import "./globals.css";
import { BRAND } from "@/lib/brand";
import { RenderJoyProvider } from "@/components/site/providers";
import { AppShell } from "@/components/site/app-shell";

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-appearance="light" data-theme="minimalism" data-skin="minimalism">
      <body className="min-h-screen bg-[var(--ws-bg)] text-[var(--ws-text-primary)] antialiased selection:bg-[var(--ws-accent)] selection:text-[var(--ws-accent-fg)]">
        <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0 opacity-0">
          <filter id="apple-liquid-glass">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <RenderJoyProvider>
          <AppShell>{children}</AppShell>
        </RenderJoyProvider>
      </body>
    </html>
  );
}
