# Md. Shefatullah Bin Sadik — Personal Portfolio

A single-page portfolio built with Next.js 14 (App Router), TypeScript, Framer Motion and Lucide icons.

Live: https://shefatullah-portfolio.vercel.app

## Features

- Projects section with category filters, animated re-layout and 3D tilt cards
- Command menu: press `Ctrl + K` (or `⌘ K`) to jump to a section, open a project, copy the email or download the CV
- Animated hero: letter-by-letter name reveal, rotating roles, tilting photo with a spinning gradient ring
- Scroll-triggered reveals, counting stats and a self-drawing experience timeline
- Scroll progress bar, active-section navbar highlight, pointer spotlight on cards, back-to-top button
- Respects the visitor's "reduce motion" setting

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run lint
npm run build
npm start
```

## Deploy

Push the project to GitHub and import the repository into Vercel.

## Editing content

All text lives in [`app/data.ts`](app/data.ts): profile links, projects, skills, experience, leadership, community and education. Components in `app/components/` only handle layout and animation.

- **Add a project:** append an entry to `projects` with a `categories` value of `ai`, `web` or `systems`.
- **Change the CV:** replace `public/Md-Shefatullah-Bin-Sadik-CV.pdf`.
- **Change the photo:** replace `public/profile.jpg` and update the `width`/`height` in `app/components/Hero.tsx` if the size differs.
- **Change the site URL:** edit `SITE_URL` in `app/data.ts`; the sitemap, robots file and metadata use it.
