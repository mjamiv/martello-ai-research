# Memory

## Completed work

- Bootstrapped an Astro 6 static site in the repo root for GitHub Pages project-site hosting.
- Added an MDX-backed content collection with frontmatter fields for `title`, `date`, `summary`, `type`, `tags`, `draft`, and `slug`.
- Built the core site structure:
  homepage stream, post pages, archive page, tag pages, about page, 404 page, RSS feed, sitemap.
- Added a simple personal-name-first visual system with a monogram logo and low-ornament reading layout.
- Added four sample posts covering all post types: `paper`, `essay`, `note`, `idea`.
- Added a GitHub Actions workflow for Pages deployment on pushes to `main`.

## Key decisions and tradeoffs

- Chose Astro + MDX instead of Jekyll or Next.js to keep the publishing flow simple and the runtime nearly zero-JS.
- Kept the information architecture as one chronological stream, with tags and post types as lightweight secondary filters.
- Configured the site for the GitHub Pages project path `/martello-ai-research/`, so internal links and assets are base-aware.
- Stored dates as strings and normalized them in helpers to avoid timezone drift on local rendering.

## Current state

- `npm run check` passes with 0 errors.
- `npm run build` passes and generates the static site in `dist/`.
- Local browser verification confirmed the homepage, nav, post routes, tag routes, RSS link, and GitHub Pages base path behavior.
- Astro emits schema deprecation hints around `z` in `src/content.config.ts`, but there are no blocking errors.

## Next steps

- Replace the sample MDX posts in `src/content/posts/` with real writing.
- Enable GitHub Pages in repo settings with source set to `GitHub Actions`.
- Push `main` to trigger the first deployment.
- Optionally replace the placeholder about copy with a more specific author statement.
