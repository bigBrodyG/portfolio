# Hero "Liquid Signature" — Design Spec

**Date:** 2026-05-31
**Section:** Hero (`src/components/sections/HeroSection.astro`)
**Goal:** Awwwards-level dynamic Hero, type-led, with WebGL liquid typography. Initial-load choreography + scroll choreography. Replaces current static Hero.

## Decisions (locked with user)

- **Motion tier:** GSAP + WebGL accent (Dave Holloway tier). Not pure DOM, not full WebGL scene.
- **Concept:** Liquid typography. The name `GIORDI` is a WebGL-rendered, displacement-driven centerpiece that reacts to mouse + scroll. No photo asset (type-led).
- **Scroll exit:** Pin + dissolve scrub — Hero pins, name liquefies/scatters into noise as About emerges beneath.

## References

- lukebaffait.fr — WebGL (OGL+Three), GSAP+ScrollTrigger+Lenis, Barba transitions.
- daveholloway.uk — Astro islands (same architecture), GSAP, Lenis, WebGL pixel-distortion, intro loading sequence.
- kerna.studio — Astro, kinetic DOM type, OGL accents.

## Motion — three acts

### Act 1 — Intro (on load, ~2.2s)
1. Black screen → animated noise/grain field.
2. `GIORDI` letters condense out of displacement noise: `uProgress` 0→1 drives high distortion → crisp. Accent `#DF6A58` bleeds at displacement edges.
3. Tagline mask-reveals line by line (clip-path / y-translate) under the name.
4. UI chrome (monogram `G.`, MENU, ©2026, role, SCROLL) fades/slides in last on a stagger.
5. Lenis smooth scroll disabled until intro completes; re-enabled at timeline end.

### Act 2 — Idle + interaction
- Pointer move → displacement ripple follows cursor (`uMouse` + `uMouseVel`); letters warp toward it. Velocity decays.
- Constant low-amplitude liquid "breathing" via `uTime` so type is never fully static.
- Magnetic pull on MENU + SCROLL (GSAP quickTo).
- Custom cursor scales on interactive elements.

### Act 3 — Scroll exit (pinned scrub)
- Hero pins (ScrollTrigger pin).
- `uDissolve` ramps 0→1 scrubbed to scroll: `GIORDI` liquefies and scatters back into noise. Scatter is shader-based (displacement + alpha erosion on the same plane) — NO separate particle system.
- UI fades on offset tracks (multi-speed).
- About section emerges from beneath. Fully reversible (scrub).

## Architecture

### WebGL text rendering — text-to-texture (NOT 3D fonts)
- Offscreen 2D canvas draws `GIORDI` in Syne, scaled to `min(DPR, 2) * extraSharpness` for crispness. Re-rendered on resize (debounced).
- Single full-bleed plane. Fragment shader samples the text texture with:
  - simplex/perlin noise displacement animated by `uTime`,
  - pointer ripple from `uMouse` + `uMouseVel`,
  - `uProgress` (intro reveal) and `uDissolve` (scroll exit),
  - accent edge color mix keyed to displacement magnitude.
- **Library:** Three.js raw (already in stack, sanctioned by CLAUDE.md). Not OGL.

### Files
- `src/lib/webgl/liquidText.ts` — renderer class. Public API: `constructor(canvas, opts)`, `setText(string)`, `setMouse(x, y, vx, vy)`, `setProgress(n)`, `setDissolve(n)`, `resize()`, `start()`, `stop()`, `dispose()`. Framework-agnostic, no React. Owns its RAF loop, GL context, uniforms.
- `src/lib/webgl/shaders/liquid.vert`, `liquid.frag` — GLSL (inline template strings acceptable if simpler for the bundler).
- `HeroSection.astro` — DOM scaffold (UI chrome, tagline, real `<h1>` a11y fallback), `<canvas>` mount, GSAP intro timeline + ScrollTrigger wiring in existing `<script>`. Reuses current design tokens + UI overlay markup.
- `src/lib/gsap.ts` — already exports pre-registered ScrollTrigger; reuse.

### Data flow
- GSAP intro timeline → `renderer.setProgress()` (noise→crisp) + DOM tweens (tagline, chrome).
- RAF loop in renderer → reads pointer + advances `uTime`.
- ScrollTrigger scrub → `renderer.setDissolve()` + UI offset tweens.
- Lenis gates intro (stop → start at timeline end).

### Lifecycle
- Init on `astro:page-load`.
- `dispose()` on `astro:before-swap`: kill RAF, release GL context, `gsap.killTweensOf`, `ScrollTrigger` kill, remove listeners.

## Accessibility

- Real `<h1>GIORDI</h1>` + tagline `<p>` in DOM always (SEO + screen readers). Canvas `aria-hidden="true"`, decorative.
- DOM text present in a11y tree even though canvas carries the visual.
- `prefers-reduced-motion: reduce` → skip WebGL entirely: render crisp static DOM `<h1>` + tagline, no canvas, no pin, instant final state.
- Keyboard: focus-visible accent rings on MENU + SCROLL retained. Pin must not trap focus; canvas not focusable.

## Performance

- Text texture rendered once + on debounced resize. Shader cost: one texture sample + noise — cheap.
- Cap DPR at 2. `powerPreference: 'high-performance'`, antialias off (crispness from hi-res texture).
- Pause RAF when tab hidden and when Hero scrolled past (ScrollTrigger `onLeave`/`onEnterBack`).
- `will-change` only during active tweens.
- WebGL context-loss guard → fallback to static DOM.
- LCP on real `<h1>` (renders immediately; canvas layers after).

## Skills used

- In-repo GSAP skills: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-performance`.
- Astro6 docs in CTX: island/client directives, `astro:page-load` lifecycle.
- context7: Three.js texture/shader API confirmation.
- design-review (gstack): final A-level validation pass.

## Out of scope (YAGNI)

- No photo/portrait integration (no asset yet; type-led by decision).
- No Barba/page transitions (single-page scroll site).
- No About/Work/Contact build — Hero only. About must merely be ready to "emerge" beneath the pin.

## Success criteria

- Intro reads as a deliberate ~2.2s reveal, not a flash.
- Name visibly reacts to mouse (liquid warp) and to scroll (dissolve scrub), reversible.
- 60fps on a typical laptop; graceful static fallback on reduced-motion + context loss.
- Real `<h1>` present for a11y/SEO; keyboard focus rings intact.
- design-review verdict: A.
