# 002 — Scroll-reveal for About and Services

- **Status**: TODO
- **Commit**: n/a
- **Severity**: MEDIUM
- **Category**: Missed opportunities, Accessibility
- **Estimated scope**: 3 files (`src/components/ScrollReveal.jsx`, `src/App.jsx`, `src/index.css`), ~120 lines

## Problem

Below the hero, **About** (`#about`, `src/App.jsx:216-232`) and **Services** (`#services`, `src/App.jsx:234-261`) mount fully visible with no motion. On a long marketing page, those blocks **teleport** into view while scrolling — a jarring change (AUDIT.md §8). The hero already spends the one-time load animation budget; lower sections should animate **once on scroll**, not on every page load.

There is no `IntersectionObserver`, `data-visible`, or scroll-linked CSS in `src/` today (grep confirms). Unused `.service-card` / `rise-stagger` in CSS were written for list entrance but are **not wired** in `App.jsx` — do not animate individual service rows (high scroll frequency within the catalog).

## Target

Marketing-only scroll reveal, **fire once**, **transform + opacity** only, **520ms** `var(--ease-out)`, **12px** `translateY`, optional **60–80ms** stagger between sibling reveals.

### New component `src/components/ScrollReveal.jsx`

```jsx
import { useEffect, useRef, useState } from 'react'

export default function ScrollReveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  ...props
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const style = delay > 0 && visible ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={style}
      {...props}
    >
      {children}
    </Tag>
  )
}
```

### CSS in `src/index.css`

```css
.scroll-reveal {
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 520ms var(--ease-out),
    transform 520ms var(--ease-out);
}

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1;
    transform: none;
    transition: opacity 0.2s var(--ease-out);
  }
  .scroll-reveal.is-visible {
    opacity: 1;
  }
}
```

Append `.scroll-reveal` rules **after** load-time animation utilities so specificity stays predictable. Do not add `scroll-reveal` to hero, header, or trust strip.

### `src/App.jsx` wiring

Import: `import ScrollReveal from './components/ScrollReveal'`

**About** — wrap the two grid children:

```jsx
<section id="about" className="grid gap-8 …" aria-labelledby="about-heading">
  <ScrollReveal>
    <div>
      <p className="mb-4 …">About us</p>
      <h2 id="about-heading" …>…</h2>
    </div>
  </ScrollReveal>

  <ScrollReveal delay={70} className="max-w-[620px] lg:justify-self-end">
    <p className="text-[15px] …">…</p>
    <p className="mt-6 text-[13px] …">…</p>
  </ScrollReveal>
</section>
```

`ScrollReveal` with `className="max-w-[620px] lg:justify-self-end"` must pass layout classes through to the outer `div` (default `Tag`).

**Services** — wrap intro column and catalog:

```jsx
<section id="services" className="grid gap-10 …" aria-labelledby="services-heading">
  <ScrollReveal>
    <div>
      <h2 id="services-heading" …>…</h2>
      …
    </div>
  </ScrollReveal>

  <ScrollReveal delay={70} className="w-full lg:max-w-[640px] lg:justify-self-end">
    <ServicesCatalog />
  </ScrollReveal>
</section>
```

Do **not** wrap each `<li>` in `ServicesCatalog`. One panel reveal is enough.

## Repo conventions to follow

- Same motion tokens as hero: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);` in `src/index.css` `@theme`.
- Rise keyframes already use **12px** Y (`src/index.css:92-95`) — match for scroll reveal.
- Press/hover on service rows stay as `transition-colors` / `transition-[opacity,transform]` only (`src/App.jsx:72-81`).

## Steps

1. Create `src/components/ScrollReveal.jsx` with the implementation above (adjust only if `ref` forwarding on custom `Tag` is needed — default `div` is fine for all current uses).
2. Add `.scroll-reveal` / `.scroll-reveal.is-visible` and reduced-motion rules to `src/index.css`.
3. Import `ScrollReveal` in `src/App.jsx` and wrap About/Services blocks as in Target. Preserve all existing `className` layout strings on the wrapped content or on `ScrollReveal` via `className`.
4. Smoke-test that `#home` hero still only uses load animations (no `scroll-reveal` class in hero subtree).

## Boundaries

- Do NOT add `motion`, `framer-motion`, or GSAP.
- Do NOT reveal on scroll: header, hero (`#home`), trust strip, individual service links.
- Do NOT use `animation-timeline: scroll()` (scroll-linked hero) — out of scope.
- Do NOT re-animate when scrolling back up (`observer.disconnect` after first intersect).
- If plan 001 is not applied yet, still safe to ship 002 independently.

## Verification

- **Mechanical:** `npm run build` succeeds.
- **Feel check:**
  - Load page — hero animates on refresh; About/Services are **not** animating until you scroll.
  - Scroll slowly to About: left heading block appears first, right copy **~70ms** after (subtle stagger).
  - Continue to Services: same pattern; catalog rises as one unit.
  - Scroll up and down again — About/Services **do not** re-animate.
- **Reduced motion:** Enable `prefers-reduced-motion` — sections visible when scrolled into view with at most a short opacity transition, no vertical movement.
- **Done when:** Only About and Services use scroll reveal; service rows unchanged; once-only behavior confirmed.