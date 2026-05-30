# Project Context — PORTFOLIO

## Astro 6 Documentation

The full Astro 6 documentation is in **`astro6-context.txt`** (Repomix pack of every
`.mdx` file from `src/content/docs/en/**` in the official docs repo).
Use it as your source of truth for all Astro APIs, config options, and behavior.
Do not hallucinate APIs or config options that aren't in the docs. If something is
unclear, say so.

The `astro-docs/` directory is the full cloned official docs repo (source of truth
for the site structure). The `astro-docs/summary/` subdirectory contains clean
extracted markdown for a subset of pages (routing, imports, middleware, SSR,
actions, endpoints, upgrade-to-v6) — use these for quick reference on those topics.

## GSAP Documentation

The official GSAP AI skills and reference docs are in the **`gsap-skills/`** directory.

**Start here:**
- `gsap-skills/.github/copilot-instructions.md` — master coding rules for all GSAP usage
- `gsap-skills/skills/llms.txt` — index of all skills with trigger terms

**Per-topic SKILL.md files** (each ~300–500 lines of precise API reference):
- `gsap-skills/skills/gsap-core/SKILL.md` — `gsap.to()`, `from()`, `fromTo()`, easing, stagger, `autoAlpha`, `matchMedia()`
- `gsap-skills/skills/gsap-timeline/SKILL.md` — `gsap.timeline()`, position parameter, labels, nesting, playback
- `gsap-skills/skills/gsap-scrolltrigger/SKILL.md` — scroll-linked animations, pinning, scrub, snap, refresh, cleanup
- `gsap-skills/skills/gsap-plugins/SKILL.md` — ScrollToPlugin, ScrollSmoother, Flip, Draggable, SplitText, MorphSVG, DrawSVG, MotionPath, CustomEase, GSDevTools
- `gsap-skills/skills/gsap-react/SKILL.md` — `useGSAP()` hook, refs, `gsap.context()`, cleanup, SSR guards
- `gsap-skills/skills/gsap-performance/SKILL.md` — performance best practices, will-change, force3D, GPU tips
- `gsap-skills/skills/gsap-utils/SKILL.md` — `gsap.utils`: clamp, mapRange, random, snap, toArray, wrap
- `gsap-skills/skills/gsap-frameworks/SKILL.md` — framework-agnostic integration patterns

**Deep reference (path-specific Copilot instructions):**
- `gsap-skills/.github/instructions/scrolltrigger.instructions.md`
- `gsap-skills/.github/instructions/react.instructions.md`

Use these files as the source of truth for GSAP. Do NOT invent plugin APIs or
method signatures not present in the docs.

**Important:** GSAP is now fully free on npm — no private repo, no auth token, no
Club GSAP membership needed. Every plugin (SplitText, MorphSVG, Flip, etc.) is
included in the public `gsap` package.

```bash
npm install gsap
```

Note: `gsap-source.txt` exists in the repo root but is empty (Repomix ran against a
non-existent path). Ignore it — the `gsap-skills/` docs are the correct reference.

## Stack

- **Framework:** Astro 6 (static output + Cloudflare Pages adapter)
- **Styling:** Tailwind CSS v4
- **UI islands:** React (client:visible / client:only where needed)
- **Animations:** GSAP + ScrollTrigger (scroll choreography) + Lenis (smooth scroll)
- **3D / WebGL:** Three.js (raw, not R3F — no React overhead)
- **Language:** TypeScript throughout
- **Deploy:** Cloudflare Pages (Cloudflare acquired Astro in Jan 2026)
