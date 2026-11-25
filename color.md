# MKK Naturopathic & General Health Clinic Ltd: Color Palette (v2)

Matches the reference design: a warm oat-colored card surface, near-black text, a soft mist canvas, and one confident accent. Herbal green replaces the reference's orange, with honey kept as a small highlight.

## Core palette

| Role | Name | Hex | Use |
|---|---|---|---|
| Canvas | Page Mist | `#F3F7F4` | Outer page background behind the cards |
| Surface | Oat | `#EEEBE2` | Hero card, section cards |
| Surface alt | Linen | `#F7F5EF` | Inner cards, form fields |
| Text | Ink | `#181C19` | Headlines and body |
| Muted text | Moss Grey | `#5B605A` | Subtext, captions |
| **Primary CTA** | Herbal | `#2F7A4B` | "Book a Consultation", logo mark |
| CTA hover | Forest | `#1E5B3A` | Hover and pressed states |
| Accent | Honey | `#D98E2B` | Leaf icon, small highlights, badges |
| Outline | Line | `#C9C6B8` | Card borders, dividers |
| Dark section | Deep Forest | `#0F2E21` | Footer, optional CTA band |
| Nav background | Nav Mist | `#F1F8F4` | Navigation surface |

## Tailwind config

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      'page-mist': '#F3F7F4',
      oat: '#EEEBE2',
      linen: '#F7F5EF',
      ink: { DEFAULT: '#181C19', muted: '#5B605A' },
      herbal: { DEFAULT: '#2F7A4B', dark: '#1E5B3A' },
      honey: '#D98E2B',
      line: '#C9C6B8',
      'deep-forest': '#0F2E21',
      'nav-mist': '#F1F8F4',
    },
  },
}
```

## Usage guide

### Page layout
- Page background: `bg-page-mist`.
- Centered container: `bg-oat rounded-3xl`, padding 24-40px. This is the card-on-canvas look from the reference.

### Navigation
- Navigation background: `bg-nav-mist rounded-full`.
- Links in `text-ink`. Primary button on the right in `bg-herbal text-white rounded-full`.

### Hero
- Headline "Natural Care. Proper Diagnosis" in `text-ink`. Only the leaf icon is `text-honey`.
- Primary button: `bg-herbal text-white rounded-full hover:bg-herbal-dark`, with an arrow icon.
- Secondary button: `border border-herbal text-herbal rounded-full hover:bg-herbal hover:text-white`. Suggested labels: "Our Services" or "Call Us".
- Clinic building photo in a `rounded-2xl` frame inside the oat card. No dark overlay; keep the photo clean as in the reference.

### Cards and sections
- Service cards: `bg-linen border border-line rounded-2xl`.
- Icon circles: `bg-herbal/10` with `text-herbal` icons.
- Headings `text-ink`, body `text-ink`, captions `text-ink-muted`.

### Footer
- `bg-deep-forest text-oat`, with `text-honey` links.

### Links
- Default `text-herbal`, hover `text-herbal-dark`. On dark backgrounds use `text-honey`.

## Contrast reference

| Pairing | Approx. ratio | Result |
|---|---|---|
| White on Herbal (`#2F7A4B`) | 5.2:1 | AA |
| Ink on Oat | 14:1 | AAA |
| Ink on Linen | 15:1 | AAA |
| Oat on Deep Forest | 12:1 | AAA |

## Typography pairing

The reference headline is a tight, clean sans-serif.
- Headings: **DM Sans** or **Inter Tight**, weight 500-600, `tracking-tight`.
- Body: **DM Sans**, weight 400, 16-18px.
- Optional: Fraunces Italic for a single accent word.

## Don'ts

- Don't use white text on Honey. Use Deep Forest instead.
- Don't use pure black (`#000`); use Ink.
- Don't use Honey for large areas. Keep it for the leaf icon, badges and small highlights.
- Don't add a second saturated accent. The design depends on one accent color plus neutrals.
