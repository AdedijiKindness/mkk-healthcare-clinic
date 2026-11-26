# MKK Naturopathic & General Health Clinic

Static site for MKK Naturopathic & General Health Clinic Ltd in Ibadan, Oyo State. One page covers home, about, services, team, and contact, with call, WhatsApp, and a consultation form.

[PRODUCT.md](./PRODUCT.md) has brand notes, placeholder copy, and a checklist of details the clinic still needs to supply.

## Deployment

Netlify runs `npm run build` and publishes `dist/`. Config is in [netlify.toml](./netlify.toml).

## Site sections

Home, About, Why us, Services, Team, and Contact all live on the same URL. The nav bar stays fixed while you scroll. On phones, call and WhatsApp stay within reach at the bottom. Sections fade in on scroll via `useScrollReveal`; if the visitor has reduced motion enabled, those effects are turned off. Photos and icons are in `public/`.

## Stack

| Piece   | Tool |
| ------- | ---- |
| UI      | React 19 |
| Build   | Vite 8 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Icons   | Lucide React, React Icons (Lucide set) |
| Hosting | Netlify (static export) |

`npm run lint` runs Oxlint.

## Local setup

You need Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Vite usually serves at `http://localhost:5173`.

### Scripts

| Command           | Description                 |
| ----------------- | --------------------------- |
| `npm run dev`     | Development server with HMR |
| `npm run build`   | Production build → `dist/`  |
| `npm run preview` | Serve the production build  |
| `npm run lint`    | Run Oxlint                  |

## Project structure

```text
clinic-project/
├── public/              # Static assets (hero image, favicon, section photos)
├── src/
│   ├── App.jsx          # Page UI and editable content constants
│   ├── useScrollReveal.js
│   ├── main.jsx
│   └── index.css        # Tailwind / global styles
├── PRODUCT.md           # Product brief, brand, client checklist
├── netlify.toml         # Netlify build settings
├── vite.config.js
└── package.json
```

## Updating copy and images

Text, phone links, and image paths sit as constants near the top of `src/App.jsx` (`heroContent`, services, team, contact, and similar). Edit those objects or replace files under `public/` rather than hunting through the markup.

Before launch, have the clinic sign off on phone numbers, WhatsApp `wa.me` links, address, hours, staff details, and any figures on the page. [PRODUCT.md](./PRODUCT.md) flags what is still placeholder.

## Going live

Netlify (settings already in the repo):

1. Connect the repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

Another host:

```bash
npm run build
```

Upload the contents of `dist/`.

## Mobile and accessibility

The layout is sized for phones first, with tap targets large enough for everyday use. Scroll animations honor `prefers-reduced-motion`. The dependency list is short on purpose so the page stays usable on mobile data.

## License

Private project (`package.json`: `"private": true`). All rights reserved unless the clinic assigns otherwise.