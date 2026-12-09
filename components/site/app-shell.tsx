"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { CommandPalette } from "@/components/ui/command-palette";
import { AnnouncementBar } from "@/components/shell/announcement-bar";
import { NavigationToggle } from "@/components/shell/navigation-toggle";
import { BrandFloatingButton } from "@/components/shell/brand-floating-button";
import { EditorialSidebar } from "@/components/shell/editorial-sidebar";
import { FloatingToolbar } from "@/components/shell/floating-toolbar";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isHome = pathname === "/";
  const isFlow = pathname.startsWith("/flow");
  const isBench = pathname.startsWith("/bench");
  const isCanvasWorkspace = isFlow || isBench;

  return (
    <>
      {isHome && <AnnouncementBar />}
      <div className="min-h-screen flex flex-col bg-[var(--ws-bg)] text-[var(--ws-text-primary)]">
        {!isHome && <NavigationToggle />}
        {!isHome && <BrandFloatingButton />}
        {isHome && <Navbar />}
        <main className={cn("flex-1", isCanvasWorkspace || isHome ? "pb-6" : "pb-24")}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.994 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4, scale: 0.996 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        {!isCanvasWorkspace && <Footer />}
        {!isHome && !isCanvasWorkspace && <FloatingToolbar />}
      </div>
      <EditorialSidebar />
      <CommandPalette />
    </>
  );
}
