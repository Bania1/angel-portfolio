# Angel Eduardo Bauste De Nicolais — Portfolio

Bilingual personal portfolio for **Angel Eduardo Bauste De Nicolais**, Industrial AI & Automation Engineer at Siemens (Industrial Edge).

**Live site:** https://bania1.github.io/angel-portfolio/

- **Spanish (default):** `/` and `/blog`
- **English:** `/en/` and `/en/blog`

Built with **Astro**, **Tailwind CSS**, **GSAP + ScrollTrigger** and **Lenis**. The design follows an industrial technical-dossier direction: matte graphite and drafting-paper surfaces, hairline rules, sharp geometry, IBM Plex Sans/Mono, and a petrol-teal accent reserved for signals and actions. The hero includes an interactive three-layer edge-topology schematic (plant OT / Industrial Edge / data & cloud).

Experience and projects are presented by impact and contribution, with realistic KPIs labelled as estimates where they are not measured results.

## Commands

Requires **Node.js 22 or newer** (the deployment workflow uses Node 24).

```bash
# Install dependencies
npm install

# Start the local development server (http://localhost:4321)
npm run dev

# Build the static production site to ./dist
npm run build

# Preview the production build locally
npm run preview
```

Note: `astro.config.mjs` sets `site: 'https://bania1.github.io'` and `base: '/angel-portfolio'` for GitHub Pages, so internal links carry that base prefix in production.

## Deployment

The site deploys automatically to **GitHub Pages** on every push to `main`, via `.github/workflows/deploy.yml` (official Astro Pages workflow, Node 24). Pages source must be set to **GitHub Actions** in Settings → Pages.

## How to add a blog post

Each article is a Markdown file; the file name becomes the URL slug.

1. Create the file in the folder for its language:
   - `src/content/blog/es/mi-articulo.md` → `/blog/mi-articulo`
   - `src/content/blog/en/my-article.md` → `/en/blog/my-article`
2. Start it with this frontmatter:

```md
---
title: "Your article title"
description: "Short summary shown in cards and SEO meta tags."
pubDate: 2026-12-17
lang: "en"
category: "Industrial Edge"
readingTime: "4 min"
draft: false
---

Write the article in Markdown here.
```

3. Commit and push (or upload the file on GitHub with **Add file → Upload files** into the language folder). GitHub Pages rebuilds and publishes it automatically in a couple of minutes. Set `draft: true` to keep a post out of the published site while you work on it.

Articles live in their own language; there is no obligation to translate every post.

## Structure

- `public/images/angel.jpg` — Profile photo
- `src/components/` — Hero (edge-topology schematic), Impact, Experience, Projects (inline SVG diagrams), Blog views, About, Navbar, Footer
- `src/content/blog/` — Spanish (`es/`) and English (`en/`) Markdown articles
- `src/data/portfolio.ts` — Experience, education, case studies, certifications, languages and skills
- `src/i18n/translations.ts` — All Spanish and English UI strings
- `src/layouts/BaseLayout.astro` — SEO/OpenGraph metadata, theme, Lenis + GSAP ScrollTrigger setup
- `src/pages/` — Bilingual routes (`/`, `/en/`, `/blog`, `/en/blog`)
