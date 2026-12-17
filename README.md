# Saad — Personal Engineering Portfolio

A responsive, dark-themed, single-page portfolio with cinematic motion design, built with
**React + TypeScript + Tailwind CSS + Vite**. All content lives in editable data files, and the
site deploys for free as a static site.

## Features

- Cinematic intro (~2.5 s): navy screen, animated monogram, "SAAD" reveal, horizontal panel split.
  Plays once per browser session, can be skipped with any key or click, is disabled for
  `prefers-reduced-motion`, and has a failsafe timer so it can never block the site.
- Hero with staggered headline reveal, animated circuit schematic and subtle pointer parallax.
- Scroll reveals, animated navigation indicator and scroll-progress line.
- Projects with category filter, spotlight hover, and an accessible detail dialog
  (focus trap, Escape to close, focus restore).
- Honest skills section: status labels instead of percentages.
- Contact form with validation. Without a backend it opens the visitor's email app; it never
  claims to send anything unless a real endpoint is configured.
- SEO metadata, favicon, JSON-LD, skip link, keyboard-friendly, reduced-motion aware.

## Requirements

- Node.js 20 or newer (developed on Node 22)
- npm

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

## Edit your content

Everything personal is centralized in `src/data/`:

| File            | What it controls                                              |
| --------------- | ------------------------------------------------------------- |
| `site.ts`       | Name, headline, status, GitHub/LinkedIn URLs, email, About text |
| `interests.ts`  | The four technical-interest cards                             |
| `projects.ts`   | Projects: status, technologies, features, links, screenshots  |
| `skills.ts`     | Skill categories and honest status per skill                  |
| `education.ts`  | Academic background and certificates (URL, date, credential ID) |
| `beyond.ts`     | "Beyond Code" items                                           |

Search for `TODO` to find every placeholder.

### Adding project screenshots

1. Put images in `public/screenshots/` (for example `encglink-home.png`).
2. Reference them in `src/data/projects.ts`:

   ```ts
   screenshots: [{ src: 'screenshots/encglink-home.png', alt: 'ENCGLINK home screen' }],
   ```

Until then, a clean "screenshot coming soon" placeholder is shown.

### Making the contact form send messages

By default the form opens the visitor's email app (`mailto:`). To send directly, create a free
form at [Formspree](https://formspree.io) and set `contact.formEndpoint` in `src/data/site.ts`
to your endpoint URL. Do not put secrets in this repository.

## Deploy for free

The build uses relative asset paths (`base: './'`), so it works on any static host.

### GitHub Pages (included workflow)

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site
   at `https://<username>.github.io/<repository>/`.

### Netlify, Vercel or Cloudflare Pages

Connect the repository and use:

- Build command: `npm run build`
- Output directory: `dist`

## Project structure

```
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── public/                        # favicon + screenshots
├── src/
│   ├── components/                # Intro, Navbar, Hero, sections, modal, helpers
│   ├── data/                      # all editable content
│   ├── lib/                       # motion constants, intro session logic
│   ├── App.tsx
│   ├── index.css                  # design tokens + global styles
│   └── main.tsx
├── index.html                     # title, description, social metadata
└── vite.config.ts
```

## Design tokens

| Token       | Value     | Use                               |
| ----------- | --------- | --------------------------------- |
| Deep navy   | `#05103C` | Primary background                |
| Crimson     | `#D9073F` | Selective emphasis, interactions  |
| Yellow      | `#F2B90F` | Highlights, indicators, details   |
| Tech blue   | `#0B368C` | Secondary surfaces and gradients  |

Defined in `src/index.css` under `@theme`.
