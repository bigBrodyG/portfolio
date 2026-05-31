# CLAUDE.md — Portfolio Giordi Fornari

## Quick orientation (read this first, skip everything else unless needed)

**CWD for all commands:** `PORTFOLIO/` (this directory)
**Dev:** `npm run dev` | **Build:** `npm run build` | **Preview:** `npm run preview`

**Stack:** Astro 6 · React 19 islands · Tailwind v4 · GSAP 3.13 · Lenis 1.3 · TypeScript 5.7
**Deploy:** Cloudflare Pages (`output: 'static'`, adapter only in prod)

---

## File map

```
src/
├── components/
│   ├── sections/          ← one file per page section
│   │   ├── HeroSection.astro       ✅ done
│   │   ├── AboutSection.astro      🚧 stub
│   │   ├── WorkSection.astro       🚧 stub
│   │   └── ContactSection.astro    🚧 stub
│   └── ui/                ← reusable atoms (Button, Card, Tag…)
├── layouts/
│   └── BaseLayout.astro   ← Lenis + GSAP init, Google Fonts, <slot />
├── pages/
│   └── index.astro        ← imports + uncomments sections as built
├── lib/
│   └── gsap.ts            ← shared gsap + ScrollTrigger instance + helpers
├── styles/
│   └── global.css         ← @import tailwindcss · design tokens · Lenis reset
└── types/
    └── index.ts           ← Project, SocialLink interfaces
```

---

## Design tokens (use these, never hardcode)

| Token | Value |
|---|---|
| `--color-bg` | `#111111` |
| `--color-bg-warm` | `#1a1a1a` |
| `--color-ink` | `#ffffff` |
| `--color-ink-muted` | `rgba(255,255,255,0.45)` |
| `--color-accent` | `#DF6A58` |
| `--font-display` | Syne 400–800 |
| `--font-body` | DM Sans 300–700 |
| `--font-mono` | JetBrains Mono |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-in-out-circ` | `cubic-bezier(0.85, 0, 0.15, 1)` |

---

## Conventions

### Astro components
- Frontmatter fences `---` for imports/props only, no logic bleed
- `<style>` scoped per component; global tokens via `var(--token)`
- `<script>` at bottom of file, TypeScript, import GSAP from `../lib/gsap`
- Cleanup on `astro:before-swap`, reinit on `astro:page-load`
- React islands: use `client:visible` by default, `client:only="react"` only when SSR breaks

### GSAP patterns
- Always import from `src/lib/gsap.ts` (pre-registered ScrollTrigger)
- `gsap.set()` initial state BEFORE timeline — never animate from default
- `will-change: transform, opacity` on animated elements in CSS
- `gsap.utils.mapRange()` for mouse-to-rotation mappings
- Use `scrollReveal()` helper from lib for standard section entrances
- Kill tweens on cleanup: `gsap.killTweensOf([el1, el2])`

### Tailwind v4
- Config-less: all customization via CSS `@theme` or `var()` in global.css
- Utility classes for layout/spacing, CSS vars for design tokens
- No `tailwind.config.js` — Tailwind reads CSS directly

### TypeScript
- Strict mode. No `any`. Use types from `src/types/index.ts`
- Component props typed inline with `interface Props` in frontmatter

---

## Docs in CTX (already indexed — fast retrieval)

```ts
// Astro 6 docs (975 sections):
ctx_search(queries: ["your question"], source: "Astro6 Docs")

// All source files indexed in current session
```

**GSAP reference:** `gsap-skills/` dir is EMPTY. Use CTX search or online docs.
**Astro:** use `ctx_search(source: "Astro6 Docs")` before guessing any API.

---

## Section build order

1. `HeroSection` ✅
2. `AboutSection` — bio text, skills chips, photo
3. `WorkSection` — project cards (type: `Project[]`)
4. `ContactSection` — email CTA + social links (type: `SocialLink[]`)

Uncomment each section in `src/pages/index.astro` when ready.

---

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

Use these files as the source of truth for GSAP. Do NOT invent plugin APIs or
method signatures not present in the docs.

**Important:** GSAP is now fully free on npm — no private repo, no auth token needed.

## Stack

- **Framework:** Astro 6 (static output + Cloudflare Pages adapter)
- **Styling:** Tailwind CSS v4
- **UI islands:** React (client:visible / client:only where needed)
- **Animations:** GSAP + ScrollTrigger (scroll choreography) + Lenis (smooth scroll)
- **3D / WebGL:** Three.js (raw, not R3F — no React overhead)
- **Language:** TypeScript throughout
- **Deploy:** Cloudflare Pages (Cloudflare acquired Astro in Jan 2026)
