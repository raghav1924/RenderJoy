# RenderJoy Design Inspiration & Liquid Glass Architecture

> Reference synthesis for RenderJoy's iOS / macOS 26 **Liquid Glass** aesthetic, WebGL hero experience, infinite component showcase, floating scroll navbar, and sculpted chrome wordmark footer.

## 1. Core Visual Language: Apple iOS / macOS 26 Liquid Glass
- **Optical Surfaces:** Translucent frosted glass (`backdrop-filter: blur(20px) saturate(180%)`) layered over subtle ambient luminance.
- **Specular Highlights & Thickness:** Multi-layered `inset` shadows (`inset 0 1px 0 rgba(255,255,255,0.65)` top rim + `inset 0 -1px 0 rgba(255,255,255,0.18)` bottom bevel) paired with `1px` semi-transparent luminous borders to convey physical glass thickness.
- **Adaptive Light & Dark:**
  - **Light Mode:** Airy translucent white glass (`rgba(255, 255, 255, 0.58)`), crisp slate ink (`#08090a`), soft ambient elevation shadows.
  - **Dark Mode:** Deep obsidian tinted glass (`rgba(18, 19, 24, 0.56)`), luminous hairline borders (`rgba(255, 255, 255, 0.14)`), and subtle specular rim highlights.
- **Scroll-Reactive Floating Chrome:** Compact, transparent top navigation at `scrollY = 0` that morphs smoothly into a floating **Liquid Glass pill** when scrolling.

---

## 2. Reference Sites & Future Task Inspiration

### AI-Ready Design Systems & Tokens
- **`designmd.app` & `getdesign.md`:** Structured `.md` design-system specifications (typography scales, color tokens, component state rules) built for AI agents and rapid prototyping.
  - *Future Task:* Export RenderJoy's 29 `--mm-*` themes as downloadable `.md` design-system specs compatible with `getdesign.md` workflows.
- **`recent.design` & `recent.design/?ref=godly`:** Live production landing-page gallery tracking asymmetrical grids, editorial typography, Bento sections, and contextual navigation.
- **`curated.design`, `bestdesignsonx.com`, `lapa.ninja/elements/all/`, `refero.design/styles`, `mobbin.com/explore/web/ui-elements`:** High-craft UI element patterns, onboarding flows, and visual hierarchy benchmarks.
- **`contra.com/divanrajoffl/work`:** High-craft motion direction, bold typography, and interactive product storytelling.

### Component Registries & Micro-Interactions
- **`useplanes.com/components`:** High-polish animated React + Tailwind v4 components with fluid layout transitions, floating docks, and sculpted chrome wordmark footers.
- **`ui.shadcn.com` & `ui.shadcn.com/view/new-york-v4/dashboard-01`:** Registry-first open-code distribution (`npx shadcn add`), clean dashboard blocks, and zero lock-in.
- **`bencho.dev`:** Gesture-grouped micro-interactions (`hover`, `press`, `drag`, `swipe`, `type`), Web Audio cues, and MCP-ready component discovery.
- **`kibo-ui.com/components/reel`:** Complex stateful primitives (reels, color pickers, code blocks, dropzones) extending shadcn registries.
- **`magicui.design/docs/components` & `reactbits.dev/tools`:** Infinite marquee showcases, kinetic text, and interactive background tooling.
- **`tactileui.dev` & `marked.dev`:** Hardware-inspired tactile UI widgets (odometers, switches, dials) with strict `prefers-reduced-motion` support.
- **`radix-ui.com`, `preline.co/docs/components/tooltip.html`, `floating-ui.com`, `lucide.dev/icons/`:** Accessible primitives, collision-aware floating popovers/tooltips, and crisp iconography.

### Shaders, Scroll Choreography, CTAs & Footers
- **`scrollshaders.com` & `scrollshaders.com/components`:** Seamless WebGL shader canvases, volumetric light flares, liquid metal textures, and scroll-reactive GPU motion.
- **`scrolltide.co/components` & `stylemoth.com` & `tryclucky.com`:** Scroll-scrubbed storytelling, playful tactile polish, and high-contrast visual rhythm.
- **`cta.gallery`:** High-conversion call-to-action sections with crisp hierarchy and immediate interactive feedback.
- **`footer.design` & Sculpted Chrome Mega-Footer:** 4-column structured navigation (`Browse`, `Docs`, `Pro`, `Studio`), subtle horizontal hairline divider, copyright + social links, anchored by an oversized metallic/Liquid-Glass `RENDERJOY` wordmark spanning the bottom edge.

---

## 3. Planned Future Enhancements (Tracked from This Reference Set)
- [ ] Exportable `DESIGN.md` per theme (`/themes/[themeId]/design.md`) inspired by `getdesign.md` / `designmd.app`.
- [ ] Scroll-scrubbed WebGL shader transitions across long-form showcase sections (`scrollshaders.com` / `scrolltide.co`).
- [ ] Additional `recent.design` & `bestdesignsonx.com` onboarding & dashboard-01 blocks in Wave 7.
