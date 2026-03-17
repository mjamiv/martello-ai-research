# Memory

## Completed work

- Bootstrapped an Astro 6 static site in the repo root for GitHub Pages project-site hosting.
- Added an MDX-backed content collection with frontmatter fields for `title`, `date`, `summary`, `type`, `tags`, `draft`, and `slug`.
- Built the core site structure: homepage stream, post pages, archive page, tag pages, about page, 404 page, RSS feed, sitemap.
- Added a simple personal-name-first visual system with a monogram logo and low-ornament reading layout.
- Added four sample posts covering all post types: `paper`, `essay`, `note`, `idea`.
- Added a GitHub Actions workflow for Pages deployment on pushes to `main`.
- **YOLO-MOAS session** (2026-03-17): 5-lead swarm with 15 agents delivered:
  - Dark mode (prefers-color-scheme + manual toggle with localStorage)
  - UI polish: sticky blurred header, post card hover states, reading progress bar, transitions
  - Accessibility: skip-to-content link, focus-visible outlines, reduced-motion guards, ARIA
  - Security: CSP meta tags, SHA-pinned GitHub Actions, npm audit in CI, Zod schema tightening, robots.txt
  - Test suite: Vitest with 26 tests across site.ts, content.ts, and schema validation
  - Performance: Astro prefetch, compressHTML, font display=optional, theme-color meta
  - Code simplification: exported parsePostDate, eliminated toPubDate duplication, consolidated CSS

## Key decisions and tradeoffs

- Chose Astro + MDX instead of Jekyll or Next.js to keep the publishing flow simple and the runtime nearly zero-JS.
- Kept the information architecture as one chronological stream, with tags and post types as lightweight secondary filters.
- Configured the site for the GitHub Pages project path `/martello-ai-research/`, so internal links and assets are base-aware.
- Stored dates as strings and normalized them in helpers to avoid timezone drift on local rendering.
- CSP uses `unsafe-inline` for scripts — required for dark mode toggle and copy button inline scripts. Acceptable since no user-generated content.
- `public/_headers` kept for future hosting migration but has no effect on GitHub Pages.
- Google Fonts with `display=optional` trades "always show custom font" for zero layout shift.

## Current state

- `npm test` passes: 26 tests in 3 files via Vitest.
- `npm run build` passes: 20 pages built in ~600ms.
- Dark mode, accessibility, security headers, prefetch, and test suite all active.
- CI pipeline: tests → audit → build → deploy.

## Next steps

- Replace the sample MDX posts in `src/content/posts/` with real writing.
- Self-host fonts instead of Google Fonts for privacy/performance.
- Expand test coverage to `getPublishedPosts()` and `getAllTags()` (needs richer astro:content mocks).
- Contrast-check dark mode muted text color (`#a89f92` on `#1a1814`).
- Consider Playwright for end-to-end visual regression tests.
- Move inline scripts to external files to remove `unsafe-inline` from CSP.
