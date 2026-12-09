# Sciqus Innovation Hub

Sciqus Infotech Pvt. Ltd. – Frontend Developer Internship Technical Assessment. Sciqus Innovation Hub is a responsive web portal built with React, Vite, and Tailwind CSS. It demonstrates a desktop and mobile experience for six structured assessment containers.

## Project Overview

Sciqus Innovation Hub is a frontend assessment project. The page is a layout shell with a sticky header, a desktop sidebar, a mobile slide-out navigation drawer, and a content grid composed of six mandatory containers:

1. **Container 1: Featured Visual Showcase** — auto/manual image carousel with indicators, captions, Previous/Next arrows, slide dots, and native touch scroll-snap.
2. **Container 2: Innovation Overview** — editorial text block with highlights and summary metrics.
3. **Container 3: Solution Gallery** — arrow-navigated image slider with counter and caption.
4. **Container 4: Engineering Standards** — static gradient panel with an engineering-principles grid.
5. **Container 5: Interactive Action Center** — dual action buttons (Explore Services / Contact Us) with live state feedback.
6. **Container 6: Dynamic Product Stream** — interactive slider with autoplay, play/pause control, and pagination dots.

Container navigation is driven by an `IntersectionObserver` that tracks which section is in view and syncs the header, sidebar, and drawer.

## Features

- Responsive layout: desktop (12-column grid), tablet (2-column), mobile (single column)
- Six interactive containers, each with keyboard, focus, and pointer support
- Accessible carousel controls (arrow keys, buttons, live status announcements)
- Pause/resume autoplay where applicable
- Respects `prefers-reduced-motion`
- Custom Sciqus brand palette via Tailwind CSS theme tokens

## Responsive Behavior

- **Desktop (lg: 1200px+):** sticky header, visible sidebar (72px), structured 12-column layout.
- **Tablet (md: 768–1199px):** responsive header, sidebar collapses into a mobile drawer triggered by the hamburger menu, 2-column grid.
- **Mobile (<768px):** responsive header, hamburger menu, navigation drawer, single-column layout.

## Accessibility

- Semantic HTML landmarks (`header`, `aside`, `main`, `section`, `nav`, `ul`, `dl`)
- ARIA roles/labels on all carousels and regions
- Keyboard navigation: ArrowLeft/ArrowRight for carousels; focus-visible outlines on all interactive elements
- `aria-current` on active navigation and slide dots
- `sr-only` status announcements for carousel changes
- `prefers-reduced-motion` honored across the app

## Technologies

- React 19 (with React StrictMode)
- JavaScript (React with JSX)
- Tailwind CSS 4 (via `@tailwindcss/vite` plugin)
- Vite 8 (build tooling)
- Oxlint (linting)

## Folder Structure

```
sciqus-frontend-assessment/
├── index.html                  # HTML shell (fonts, favicon, viewport)
├── vite.config.js              # Vite + React + Tailwind plugins
├── package.json
├── package-lock.json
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

## Screenshots

> Placeholder — add screenshots of the desktop, tablet, and mobile views here.

- Desktop view
- Tablet view
- Mobile view

## License

This project is for the Sciqus Infotech Frontend Developer Internship Technical Assessment.
