# Angel Eduardo Bauste De Nicolais — Personal Portfolio

Bilingual personal portfolio built with **Astro**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, and **Three.js** (hero edge-computing particle network only).

- **Spanish (default):** `/` and `/blog`
- **English:** `/en/` and `/en/blog`

## Commands

```bash
# Install dependencies
npm install

# Start local development server (default http://localhost:4321)
npm run dev

# Build static production site to ./dist
npm run build

# Preview production build locally (default http://localhost:4321)
npm run preview
```

## How to Add a Blog Post

Blog posts use Astro Content Collections (`src/content.config.ts`) and live in `src/content/blog/`.

1. Create a Markdown file in:
   - `src/content/blog/es/your-slug.md` for Spanish (`/blog/your-slug`)
   - `src/content/blog/en/your-slug.md` for English (`/en/blog/your-slug`)
2. Add the required frontmatter at the top:

```md
---
title: "Your article title"
description: "Short summary shown in cards and SEO meta tags."
pubDate: 2026-12-17
lang: "en" # "es" or "en"
category: "Industrial Edge" # Any category label; filter chips update automatically
readingTime: "4 min"
draft: false
---

Write your article content in Markdown here.
```

3. Run `npm run build` or refresh `npm run dev` — the article, category filter chip, and route are generated automatically.

## Structure

- `public/images/angel.jpg` — Profile photo
- `src/components/` — Hero (with Three.js edge network), Impact, Experience (with pinned philosophy panel), Projects (with inline SVG architectural diagrams), Blog views, About, Navbar, Footer
- `src/content/blog/` — Spanish (`es/`) and English (`en/`) Markdown articles
- `src/data/portfolio.ts` — Structured experience, education, case studies, certifications, languages, and skills
- `src/i18n/translations.ts` — All Spanish and English UI strings
- `src/layouts/BaseLayout.astro` — SEO/OpenGraph metadata, dark/light theme initialization, Lenis + GSAP ScrollTrigger orchestration
- `src/pages/` — Bilingual routes (`/`, `/en/`, `/blog`, `/en/blog`)
