# Sciqus Innovation Hub

Sciqus Infotech Frontend Assessment — a responsive web portal built with React, Vite, and Tailwind CSS. It demonstrates a desktop and mobile experience for six structured assessment containers.

## Project Overview

Sciqus Innovation Hub is a frontend assessment project showcasing a layout shell with a sticky header, a desktop sidebar, a mobile slide-out navigation drawer, and a content grid composed of six mandatory containers:

1. **Featured Visual Showcase (Container 1)** — auto/manual image carousel with indicators, captions, Previous/Next arrows, slide dots, and native touch scroll-snap.
2. **Innovation Overview (Container 2)** — editorial text block with highlights and summary metrics.
3. **Solution Gallery Slider (Container 3)** — arrow-navigated image slider with counter and caption.
4. **Engineering Standards (Container 4)** — static gradient panel with an engineering-principles grid.
5. **Interactive Action Center (Container 5)** — dual action buttons (Explore Services / Contact Us) with live state feedback.
6. **Dynamic Product Stream (Container 6)** — interactive slider with autoplay, play/pause control, and pagination dots.

Container navigation is driven by an `IntersectionObserver` that tracks which section is in view and syncs the header, sidebar, and drawer.

## Features

- Responsive layout: desktop (12-column grid), tablet (2-column), mobile (single column)
- Six interactive containers, each with keyboard, focus, and pointer support
- Accessible carousel controls (arrow keys, buttons, live status announcements)
- Pause/resume autoplay where applicable
- Respects `prefers-reduced-motion`
- Custom Sciqus brand palette via Tailwind CSS theme tokens

## Technologies

- React 19 (with React StrictMode)
- Vite 8 (build tooling)
- Tailwind CSS 4 (via `@tailwindcss/vite` plugin)
- Oxlint (linting)

## Responsiveness

- **Desktop (lg: 1200px+):** 12-column grid; sidebar rail (72px) is visible.
- **Tablet (md: 768–1199px):** 2-column grid; sidebar collapses into a mobile drawer triggered by the hamburger menu.
- **Mobile (<768px):** single-column grid; sidebar replaced by a slide-out `<dialog>` drawer.

## Accessibility

- Semantic HTML landmarks (`header`, `aside`, `main`, `section`, `nav`, `ul`, `dl`)
- ARIA roles/labels on all carousels and regions
- Keyboard navigation: ArrowLeft/ArrowRight for carousels; focus-visible outlines on all interactive elements
- `aria-current` on active navigation and slide dots
- `sr-only` status announcements for carousel changes
- `prefers-reduced-motion` honored across the app

## Project Folder Structure

```
sciqus-frontend-assessment/
├── index.html                  # HTML shell (fonts, favicon, viewport)
├── vite.config.js              # Vite + React + Tailwind plugins
├── package.json
├── README.md
├── public/                     # favicon.svg, icons.svg
└── src/
    ├── App.jsx                 # main layout + container grid
    ├── main.jsx                # entry point
    ├── index.css               # Tailwind theme tokens
    ├── data/contentData.js     # centralized content/config data
    ├── assets/carousel/        # slide images
    └── components/
        ├── containers/         # Container1–6, ContainerCard
        ├── layout/             # AppShell, Header, Sidebar, MobileDrawer, SidebarNav
        └── ui/                 # Icon
```

## Installation and Setup

1. Ensure Node.js (LTS) is installed.
2. Clone or copy the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |

## Production Build

`npm run build` produces minified, content-hashed assets in `dist/` (JS, CSS, images) with a minified `index.html`.

## Screenshots

> Placeholder — add screenshots of the desktop, tablet, and mobile views here.

- Desktop view
- Tablet view
- Mobile view (with drawer open)

## GitHub Repository

This project is a local submission. To use it with GitHub, create a repository and push the project files (excluding `node_modules` and `dist`). See `.gitignore` for exclusions.
