# 001 — Polish hero entrance choreography

- **Status**: TODO
- **Commit**: n/a
- **Severity**: MEDIUM
- **Category**: Cohesion & tokens, Physicality
- **Estimated scope**: 2 files (`src/index.css`, `src/App.jsx`), ~60 lines

## Problem

The hero uses load-time CSS animations (`rise`, `slide-in-right`, `fade-in`, `reveal-image`) but a few choices fight each other or mis-state the photo motion.

**1. Photo scale mismatch** — `src/index.css:207-210`:

```css
.reveal-image img {
  opacity: 0;
  transform: scale(1.06);
  animation: scale-in 700ms var(--ease-out) 0.2s forwards;
}
```

`scale-in` keyframes (`src/index.css:107-109`) start at `scale(0.96)`, not `1.06`. The animation fights the inline initial transform and the reveal does not read as a gentle zoom-out.

**2. Nested opacity on hero copy** — `src/App.jsx:166-184`: the CTA column has `slide-in-right delay-3` while the paragraph inside also has `fade-in delay-4`. Two opacity animations on parent + child make the subcopy feel late and muddy.

**3. Token drift** — Hero paths use `var(--ease-out)` but sibling utilities still hard-code weak curves (`src/index.css:140-150`, `225`, `234`). Not hero-blocking, but the hero photo should not depend on the generic `scale-in` keyframe.

**4. Stagger increments** — Delays are 40ms steps (`delay-2` = 0.08s). For a marketing hero, **60ms** between headline lines reads cleaner (per choreography guidance in AUDIT.md §7).

## Target

- Dedicated **hero photo** keyframe: zoom from **1.06 → 1**, opacity **0 → 1**, **700ms**, `var(--ease-out)`, delay **280ms** on `.hero-photo img` only.
- Hero copy column: **one** entrance motion on the column wrapper (`slide-in-right`); remove `fade-in` from the inner `<p>`.
- Hero stagger: line 2 uses **`delay-h2`** at **60ms**; CTA column **`delay-h3`** at **120ms**; photo delay stays **280ms** (unchanged feel).
- Trust strip: keep **opacity-only** `fade-in` at **350ms**, **`delay-h4`** at **180ms** (no `translateY`).
- Do **not** change About/Services (plan 002).

### CSS to add / change

```css
@keyframes hero-photo-reveal {
  from { opacity: 0; transform: scale(1.06); }
  to { opacity: 1; transform: scale(1); }
}

.delay-h2 { animation-delay: 60ms; }
.delay-h3 { animation-delay: 120ms; }
.delay-h4 { animation-delay: 180ms; }

.hero-photo img {
  opacity: 0;
  transform: scale(1.06);
  animation: hero-photo-reveal 700ms var(--ease-out) 280ms forwards;
}
```

Remove `.hero-photo.reveal-image img` override that pointed at `scale-in`. Keep `.reveal-image` for any future non-hero usage.

### App.jsx class map

```jsx
<span className="rise flex items-center gap-1">…</span>
<span className="rise mt-2 block sm:mt-3 delay-h2">…</span>
<div className="slide-in-right delay-h3 lg:justify-self-end lg:pr-2">
  …
  <p className="max-w-[420px] text-[14px] leading-[1.65] text-ink-muted">…</p>  {/* no fade-in */}
</div>
<figure className="hero-photo mt-8 overflow-hidden rounded-[18px] …">  {/* drop reveal-image */}
<section className="hero-trust-strip fade-in delay-h4 …">
```

## Repo conventions to follow

- Easing/duration tokens live in `@theme` in `src/index.css` — exemplar: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);` (lines 42–44).
- Hero entrances already use `.rise` / `.slide-in-right` at **560ms** `var(--ease-out)` (lines 133–156) — keep those durations.
- Reduced motion: extend existing block `src/index.css:238-251` — add `.delay-h2`, `.delay-h3`, `.delay-h4`, `.hero-photo img` alongside `.hero-photo.reveal-image img` (rename selector to `.hero-photo img`).

## Steps

1. **`src/index.css`** — Add `@keyframes hero-photo-reveal` after `@keyframes slide-in-right`. Add `.delay-h2`, `.delay-h3`, `.delay-h4` near existing `.delay-*` (keep old delays for non-hero use).
2. **`src/index.css`** — Replace `.reveal-image img` hero override: delete `.hero-photo.reveal-image img` block; add `.hero-photo img` rule using `hero-photo-reveal` as in Target.
3. **`src/index.css`** — Update `@media (prefers-reduced-motion: reduce)` to reset `.hero-photo img` (opacity 1, animation `fade-in 0.2s var(--ease-out) forwards`, `transform: none`, `animation-delay: 0s`).
4. **`src/App.jsx`** — Update hero classes per Target: swap `delay-2` → `delay-h2`, `delay-3` → `delay-h3`, `delay-5` → `delay-h4` on trust strip; remove `fade-in delay-4` from hero paragraph; remove `reveal-image` from hero `<figure>`, keep `hero-photo`.

## Boundaries

- Do NOT add scroll-reveal code (plan 002).
- Do NOT animate the leaf, nav, or trust **numbers** individually.
- Do NOT install dependencies.
- Do NOT refactor `.rise-stagger` / `.service-card` curves in this plan (out of scope).
- If hero markup no longer matches line numbers, match by `id="home"` and `hero-heading`.

## Verification

- **Mechanical:** `npm run build` succeeds.
- **Feel check:** Hard reload at `http://localhost:5174/`. In DevTools Animations at **50%** speed:
  - Line 1 headline appears, line 2 **~60ms** later, CTA column **~120ms** after line 1, photo **last** with zoom-out from 1.06 (not shrink-from-0.96).
  - Subcopy fades in **with** the column slide (no extra late fade).
  - Trust strip: opacity only, no vertical drift.
- **Reduced motion:** Rendering → `prefers-reduced-motion: reduce` — all hero text visible quickly, no `translateY`/`translateX` on hero blocks.
- **Done when:** Photo reveal reads as one smooth zoom; no double-fade on hero paragraph; stagger order is headline → CTAs → photo → trust.