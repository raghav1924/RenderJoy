import React from "react";
import { cn } from "@/lib/utils";

/**
 * RenderJoy ("Tangential Wing") symbol — designed in Figma:
 * sculptural single-silhouette mark subtly encoding R and J via
 * tangential canopy & nested pendulum separated by an intentional negative-space arch.
 */
export function RenderJoyMark({
  className,
  size = 24,
  variant = "default",
}: {
  className?: string;
  size?: number;
  variant?: "default" | "titanium";
}) {
  const isTitanium = variant === "titanium";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(
        "shrink-0",
        isTitanium &&
          "drop-shadow-[0_18px_32px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_20px_38px_rgba(0,0,0,0.75)]",
        className
      )}
    >
      {isTitanium && (
        <defs>
          {/* Precision-milled black & brushed titanium gradient */}
          <linearGradient id="rj-titanium-body" x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#08090c" />
            <stop offset="22%" stopColor="#1e222a" />
            <stop offset="40%" stopColor="#858e9e" />
            <stop offset="48%" stopColor="#f5f7fa" />
            <stop offset="55%" stopColor="#5c6370" />
            <stop offset="74%" stopColor="#101217" />
            <stop offset="90%" stopColor="#3a404c" />
            <stop offset="100%" stopColor="#060709" />
          </linearGradient>

          {/* Secondary diagonal specular metal reflection */}
          <linearGradient id="rj-titanium-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="28%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="52%" stopColor="#000000" stopOpacity="0.25" />
            <stop offset="78%" stopColor="#dbe3ee" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
          </linearGradient>

          {/* Machined titanium chamfered edge rim */}
          <linearGradient id="rj-titanium-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="35%" stopColor="#8c96a6" stopOpacity="0.32" />
            <stop offset="70%" stopColor="#1c2026" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.65" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M18 18C18 14.6863 20.6863 12 24 12H50C69.8822 12 86 28.1178 86 48C86 61.1 79.05 72.58 68.62 78.92C64.28 81.56 58.8 78.42 58.8 73.34V52C58.8 42.6112 51.1888 35 41.8 35C34.5 35 28.8 40.4 28.8 47.6V73.5C28.8 77.0899 25.8899 80 22.3 80C19.9252 80 18 78.0748 18 75.7V18Z"
        fill={isTitanium ? "url(#rj-titanium-body)" : "currentColor"}
        stroke={isTitanium ? "url(#rj-titanium-rim)" : undefined}
        strokeWidth={isTitanium ? 1.15 : undefined}
      />
      <path
        d="M37.5 52C37.5 47.0294 41.5294 43 46.5 43C51.4706 43 55.5 47.0294 55.5 52V71C55.5 80.3888 47.8888 88 38.5 88C33.1 88 28.3 85.48 25.18 81.55C31.3 80.6 37.5 76.2 37.5 69.5V52Z"
        fill={isTitanium ? "url(#rj-titanium-body)" : "currentColor"}
        stroke={isTitanium ? "url(#rj-titanium-rim)" : undefined}
        strokeWidth={isTitanium ? 1.15 : undefined}
      />
      {isTitanium && (
        <>
          <path
            d="M18 18C18 14.6863 20.6863 12 24 12H50C69.8822 12 86 28.1178 86 48C86 61.1 79.05 72.58 68.62 78.92C64.28 81.56 58.8 78.42 58.8 73.34V52C58.8 42.6112 51.1888 35 41.8 35C34.5 35 28.8 40.4 28.8 47.6V73.5C28.8 77.0899 25.8899 80 22.3 80C19.9252 80 18 78.0748 18 75.7V18Z"
            fill="url(#rj-titanium-sheen)"
            style={{ mixBlendMode: "screen" }}
          />
          <path
            d="M37.5 52C37.5 47.0294 41.5294 43 46.5 43C51.4706 43 55.5 47.0294 55.5 52V71C55.5 80.3888 47.8888 88 38.5 88C33.1 88 28.3 85.48 25.18 81.55C31.3 80.6 37.5 76.2 37.5 69.5V52Z"
            fill="url(#rj-titanium-sheen)"
            style={{ mixBlendMode: "screen" }}
          />
        </>
      )}
    </svg>
  );
}

/**
 * Understated geometric sans-serif wordmark for RenderJoy.
 */
export function RenderJoyWordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-medium tracking-[-0.035em] leading-none select-none",
        className
      )}
    >
      RenderJoy
    </span>
  );
}

/**
 * Horizontal brand lockup: Tangential Wing symbol + RenderJoy wordmark.
 */
export function RenderJoyLogo({
  markSize = 22,
  className,
  wordmarkClassName,
}: {
  markSize?: number;
  className?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <RenderJoyMark size={markSize} />
      <RenderJoyWordmark className={cn("text-[15px]", wordmarkClassName)} />
    </span>
  );
}
