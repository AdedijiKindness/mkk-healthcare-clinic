# PRODUCT.md

## Product
**MKK Naturopathic & General Health Clinic Ltd** — a naturopathic and general health clinic in Ibadan, Oyo State, Nigeria.

## Mission
Provide whole-person, naturopathic care grounded in accurate diagnosis for individuals and families in Ibadan and surrounding areas.

## Audience
- Primary: Yoruba- and English-speaking Nigerians in Ibadan/Oyo State
- Device context: Mostly mid-range Android phones, mobile data, bright sunlight
- Behaviour: Trust-first decision making; contact via call or WhatsApp before booking
- Accessibility: Must be readable outdoors on low-end screens; WCAG AA minimum

## Core Offering
- Herbal Medicine
- Nutrition & Diet
- Diagnostics
- Chronic Care
- Wellness
- Detox Therapy

## Key Differentiators
- Natural medicine approach
- Proper diagnosis before treatment
- Local presence in Ibadan
- Practitioner-led care (Dr. Kemi Adeyemi, Lead Naturopathic Physician — *placeholder, unverified*)

## Brand Voice
Warm, confident, friendly — the bold clarity common on Nigerian signage and flyers. Not clinical/cold, not playful/informal. Trustworthy and direct.

## Visual Identity (Incumbent)
- Deep forest green (#0F3D33) as anchor — suits naturopathic care, quiet nod to Nigerian green
- Gold/amber accent (#E8B23A) for highlights
- Pale grey-green off-white background (to be replaced with warm cream)
- Rounded pills, soft shadows, leaf icon mark

## Constraints & Must-Keep
- Headline copy: "Natural Care. Proper Diagnosis." with leaf icon (approved, do not change)
- Real clinic building photo at `/images/clinic-hero.jpg` (must crop for signage legibility)
- Two pages only: Home, Team/Contact
- Static hosting on Netlify
- Stack: Vite + React + Tailwind CSS
- No heavy animation libraries; respect `prefers-reduced-motion`
- All editable content in one config object at top of hero component
- No invented testimonials, ratings, licence numbers, years in practice, or medical claims
- Placeholder content clearly marked for client to supply

## Placeholders Client Must Supply
1. Clinic phone number (real, not +234 800 000 0000)
2. WhatsApp number (for wa.me link)
3. Clinic address or landmark (how patients find it)
4. Opening hours (e.g., "Mon–Fri 8am–6pm, Sat 9am–2pm")
5. Practitioner name, title, photo (Dr. Kemi Adeyemi is unverified placeholder)
6. Second photo: practitioner at work or lab/diagnostics area
7. Yoruba welcome line approval ("Ẹ káàbọ̀ / Welcome" — only if client approves)
8. Service descriptions (one plain-English line per service for the grid)

## Technical Notes
- Self-host fonts via @fontsource (Bricolage Grotesque or Plus Jakarta Sans for headings; Plus Jakarta Sans or DM Sans for body)
- Preload heading font, `font-display: swap`, subset for Latin + Latin Extended Additional (Yoruba: ẹ, ọ, ṣ, tone marks)
- Mobile-first: 375px layout first, sticky bottom bar on mobile with Call/WhatsApp (48px min tap targets)
- Hero photo: object-position to show signage; no upscale/filter to hide softness
- Practitioner card: easy to swap name, title, photo
- Vertical rhythm tight: headline, CTAs, info strip within one phone screen