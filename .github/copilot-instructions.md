# Copilot Instructions

## Project Overview

This repository is a static GitHub Pages website built with HTML, CSS, and vanilla JavaScript. There is no package manifest or configured build, test, or lint runner.

## Build, Test, and Preview

- There is no build step, test suite, or lint command configured in the repository. There is no single-test command.
- To preview from the repository root, run `python -m http.server 8000` and open `http://localhost:8000/`. Use an HTTP server rather than opening pages with `file://`, because the home page fetches `sections.json`.
- Validate navigation and relative asset links in a browser, including the individual section and content pages being changed.

## Architecture

- The root `index.html` is the landing page. It loads the shared `style.css` and `main.js`.
- The homepage cards are generated at runtime: `main.js` fetches `sections.json`, then creates a link for each section using its `name`, `icon`, `title`, and `description`. Add or update homepage sections in `sections.json`; keep each `name` aligned with a root directory containing an `index.html`.
- Section directories provide their own index pages (for example `postcards/`, `projects/`, and `Tet_lixi/`). Many use the root stylesheet via `../style.css`; page-specific styles may be inline.
- Content pages can be standalone mini-sites with their own stylesheets and scripts. The postcard cards under `postcards/<id>/` are intentionally unlisted from `postcards/index.html`; their directory URLs are shared directly. The `Tet_lixi/` section similarly links to individual experiences such as `Tet_lixi/MinhHuy/`.
- GitHub Pages directory routing relies on `index.html` entry points. Keep asset and navigation URLs relative to the page's directory so they continue to work when hosted under the repository's site root.

## Repository Conventions

- The root `style.css` owns the shared design tokens and common landing-page components. Reuse its CSS variables and shared classes on pages that link it; keep a standalone experience's styling isolated when it has its own visual design.
- Use `style.css` for the shared root stylesheet and `styles.css` for page-scoped stylesheets, matching the existing files.
- The site uses vanilla JavaScript. The homepage initializes on `DOMContentLoaded`; standalone pages may keep their own page-specific behavior in a local script or inline script, as existing pages do.
- When adding a section, create its root-level directory and `index.html`, then add a matching entry to `sections.json`. When adding a postcard, create a standalone `postcards/<id>/` page and assets, and do not add it to the postcard listing; preserve its `noindex` metadata.
- Existing pages use both English and Vietnamese content. Preserve the language and interaction style of the page being edited.
