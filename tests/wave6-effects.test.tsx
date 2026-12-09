import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AsciiWebgl } from "@/registry/components/ascii-webgl";
import { DitherField } from "@/registry/components/dither-field";
import { PixelTrail } from "@/registry/components/pixel-trail";
import { RetroCrt } from "@/registry/components/retro-crt";
import { CodeRain } from "@/registry/components/code-rain";
import { LiquidGradient } from "@/registry/components/liquid-gradient";
import { Eclipse } from "@/registry/components/eclipse";
import { Caustics } from "@/registry/components/caustics";
import { Ferrofluid } from "@/registry/components/ferrofluid";
import { Cymatics } from "@/registry/components/cymatics";
import { ThinFilm } from "@/registry/components/thin-film";
import { Streaks } from "@/registry/components/streaks";
import { Magma } from "@/registry/components/magma";
import { Warp } from "@/registry/components/warp";
import { Galaxy } from "@/registry/components/galaxy";
import { Voxel } from "@/registry/components/voxel";

describe("Wave 6 — Visual Effects Components", () => {
  it("AsciiWebgl renders character matrix and children cleanly", () => {
    const { container } = render(
      <AsciiWebgl cols={16} rows={6}>
        <span>Matrix Overlay</span>
      </AsciiWebgl>
    );
    expect(container.querySelector("pre")).toBeInTheDocument();
    expect(screen.getByText("Matrix Overlay")).toBeInTheDocument();
  });

  it("DitherField renders ordered Bayer matrix", () => {
    const { container } = render(<DitherField cols={8} rows={4} />);
    expect(container.querySelectorAll("span").length).toBe(32);
  });

  it("PixelTrail activates cells on hover/focus/click", () => {
    render(<PixelTrail cols={4} rows={3} />);
    const cell = screen.getByRole("button", { name: "Pixel cell 5" });
    fireEvent.click(cell);
    expect(cell).toHaveClass("scale-105");
  });

  it("RetroCrt toggles scanlines overlay", () => {
    const { container } = render(<RetroCrt label="CH-09" />);
    expect(container.querySelector('[data-crt-scanlines="true"]')).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Scanlines: ON/i }));
    expect(container.querySelector('[data-crt-scanlines="true"]')).not.toBeInTheDocument();
  });

  it("CodeRain toggles falling glyph timer", () => {
    render(<CodeRain cols={4} rows={3} />);
    const btn = screen.getByRole("button", { name: "Pause Rain" });
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: "Resume Rain" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("LiquidGradient switches ambient mood", () => {
    render(<LiquidGradient />);
    fireEvent.click(screen.getByRole("button", { name: "Solar" }));
    expect(screen.getByText("Solar Mesh")).toBeInTheDocument();
  });

  it("Eclipse switches corona phase", () => {
    render(<Eclipse />);
    const btn = screen.getByRole("button", { name: "Diamond Ring" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });

  it("Caustics toggles refraction intensity", () => {
    render(<Caustics />);
    const btn = screen.getByRole("button", { name: "Ripple" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });

  it("Ferrofluid switches magnetic polarity", () => {
    render(<Ferrofluid />);
    const repel = screen.getByRole("button", { name: "Repel" });
    fireEvent.click(repel);
    expect(repel).toHaveAttribute("aria-pressed", "true");
  });

  it("Cymatics switches resonance frequency", () => {
    render(<Cymatics />);
    const btn = screen.getByRole("button", { name: "640Hz" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });

  it("ThinFilm updates viewing angle incidence", () => {
    render(<ThinFilm />);
    fireEvent.click(screen.getByRole("button", { name: "75°" }));
    expect(screen.getByText("Incidence: 75°")).toBeInTheDocument();
  });

  it("Streaks toggles Warp and Cruise mode", () => {
    render(<Streaks />);
    fireEvent.click(screen.getByRole("button", { name: "Mode: Cruise" }));
    expect(screen.getByRole("button", { name: "Mode: Warp" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  it("Magma switches thermal state", () => {
    render(<Magma />);
    fireEvent.click(screen.getByRole("button", { name: "Dormant" }));
    expect(screen.getByText("Thermal: Dormant")).toBeInTheDocument();
  });

  it("Warp toggles Hyperspace and Sublight", () => {
    render(<Warp />);
    fireEvent.click(screen.getByRole("button", { name: "Hyperspace" }));
    expect(screen.getByRole("button", { name: "Sublight" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("Galaxy switches spiral arm count", () => {
    render(<Galaxy />);
    const btn = screen.getByRole("button", { name: "4 Arms" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });

  it("Voxel toggles cube illumination", () => {
    render(<Voxel />);
    const west = screen.getByRole("button", { name: "West" });
    expect(west).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(west);
    expect(west).toHaveAttribute("aria-pressed", "true");
  });
});
