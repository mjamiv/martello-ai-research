# Martello AI Research

Minimal Astro-powered personal research blog for papers, essays, notes, and ideas. The site is built for GitHub Pages and optimized for simple long-form publishing.

## Stack

- Astro static site
- MDX content collection
- GitHub Pages deployment via GitHub Actions

## Local development

```bash
npm install
npm run dev
```

The site runs locally at `http://localhost:4321/martello-ai-research/`.

## Verification

```bash
npm run check
npm run build
```

Expected output: static files in `dist/`.

## Content authoring

Create posts in `src/content/posts/` with this frontmatter:

```md
---
title: "Post title"
date: "2026-03-17"
summary: "One-line description."
type: "essay"
tags:
  - strategy
  - research
draft: false
slug: "post-title"
---
```

Allowed `type` values:

- `paper`
- `essay`
- `note`
- `idea`

## GitHub Pages

The included workflow deploys on pushes to `main`.

Repo settings required:

1. Go to GitHub `Settings > Pages`.
2. Set source to `GitHub Actions`.
3. Push to `main`.

Production URL:

- `https://mjamiv.github.io/martello-ai-research/`
