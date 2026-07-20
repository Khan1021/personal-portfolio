# Personal Portfolio

Zaynab Khan's personal portfolio — a single-page site covering education, work experience, projects, and contact details.

**Live site:** https://khan1021.github.io/personal-portfolio/

## Tech stack

- Plain HTML/CSS/JS — no framework, no bundler
- [Tailwind CSS v4](https://tailwindcss.com/) via the standalone CLI, compiled to a static stylesheet (not the Play CDN)
- [Puppeteer](https://pptr.dev/) for local screenshots and generating the Open Graph share image
- Hosted on GitHub Pages, deployed automatically from `main`

## Project structure

```
index.html          the entire site (single page, hash-routed sections)
src/input.css        Tailwind entry point
css/style.css         built stylesheet (generated — see below)
images/                photos, logos, and icons used on the site
og-card.html            source template for the social share image
og-image.js              renders og-card.html to images/og-image.jpg via Puppeteer
screenshot.js             renders a full-page screenshot of index.html via Puppeteer
zaynab_khan_cv.pdf          downloadable CV
```

## Getting started

Install dependencies:

```
npm install
```

Build the CSS (required after any change to Tailwind classes in `index.html`):

```
npm run build:css
```

Or watch and rebuild automatically while editing:

```
npm run watch:css
```

Serve the site locally, e.g.:

```
python -m http.server 8000
```

then open `http://localhost:8000/index.html`.

## Regenerating the Open Graph image

If the name, tagline, or profile photo changes, regenerate the social share image:

```
node og-image.js
```

This re-renders `og-card.html` (1200×630) to `images/og-image.jpg`.

## Deployment

GitHub Pages serves directly from the `main` branch root — there is no CI build step, so `css/style.css` and `images/og-image.jpg` must be built and committed locally before pushing; they are not generated at deploy time.
