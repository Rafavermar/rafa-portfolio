# rafa-site

Personal website for Rafael Vera Marañón, built with Astro (static output) and published on GitHub Pages. Bilingual (`/en/`, `/es/`), light/dark theme, no UI framework. The only runtime dependency besides Astro is `three`, loaded with a dynamic import for the home-page scene.

## Local Development

Recommended local runtime: Node.js 22.12.0 or newer.

```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run check:dist # internal links/anchors + no e-mail, phone, IPs or private hosts in dist/
npm run preview    # serve dist/ locally
```

## Structure

| Path | What lives there |
| --- | --- |
| `src/pages/[lang]/index.astro` | Home (EN/ES): hero, products, updates, experience, open source & writing, certifications & education, contact |
| `src/pages/en/products/`, `src/pages/es/productos/` | Product case pages |
| `src/pages/en/projects/`, `src/pages/es/proyectos/` | Filterable archive and project pages |
| `src/pages/index.astro` | Root: sends visitors to `/es/` or `/en/` (saved choice, then browser language) |
| `src/i18n/ui.ts` | Interface copy in English and Spanish (Spain) and route helpers |
| `src/data/*.json` | Profile, products, updates, experience and education (EN/ES) |
| `src/content/{projects,articles,certifications}/` | Markdown collections |
| `src/scripts/globe.ts` | Three.js scene, loaded after first paint, only with WebGL; static fallback otherwise |
| `src/assets/` | Images and fonts processed by `astro:assets` (WebP/AVIF, responsive) |
| `public/documents/` | Public CVs (EN/ES) without phone, e-mail or postal address |
| `public/og/` | Static Open Graph images per language |

Old routes (`/projects/…`, `/about/`, `/writing/`, `/certifications/`, `/contact/`, `/expertise/`) redirect to the English pages (see `redirects` in `astro.config.ts`).

## Add An Update ("Novedades")

Updates are a hand-reviewed list in `src/data/updates.json`; they are not generated from private repositories (GitHub Pages builds have no access to them). Add an entry at the top:

```json
{ "date": "2026-12-05", "product": "takt", "en": "Short sentence in English", "es": "Frase breve en español de España" }
```

- `product` must be one of the ids in `src/data/products.json` (`reveia`, `takt`, `quorum`, `lunar`, `platform`).
- Write what changed for a reader, not the pull-request title. Never include domains, hostnames, user data or internal details.
- Optional `"link": { "label": { "en": …, "es": … }, "url": { "en": …, "es": … } }` points to a public product page (for example a beta download page), never to instances or private repositories.
- The list is sorted by date at build time; the product case page shows its own entries.

## Products

`src/data/products.json` holds each product's status, stage (0 = idea … 4 = running), description, flow and "what exists today" in both languages. `private: true` shows "Request access / Pedir acceso", which points to a LinkedIn message or the contact section; add `"access": false` to hide it on the card and the case page. Private products never link to instances or repositories.

## Add A Project

Create a new Markdown file in `src/content/projects/`, for example:

```md
---
kind: "oss" # oss | lab | archive (default)
order: 6
year: 2026
title: "Data Platform Modernization"
descriptionEs: "Resumen breve en español."
description: "Short, plain-language summary."
context: "Where this work fits."
problem: "The problem or constraint."
solution: "What was designed or delivered."
stack:
  - Azure
  - Databricks
  - Terraform
impact: "Measured or observed impact, if public-safe."
tags:
  - Data platform
  - Lakehouse
links:
  - label: "Repository"
    url: "https://github.com/example/repo"
---

Optional longer notes can go here.
```

Do not include private client names, internal architecture details, credentials, or screenshots unless they are explicitly approved for publication.

## Add An Article

Create a new Markdown file in `src/content/articles/`, for example:

```md
---
lang: "en" # language of the article itself
title: "Article Title"
date: "2026-05-01"
source: "Medium"
summary: "Short summary of the article."
externalUrl: "https://medium.com/@jr.vera.ma/example"
tags:
  - Databricks
  - Azure
---
```

Use `externalUrl` for LinkedIn, Medium, or any other external platform.

## Add A Certification

Create a new Markdown file in `src/content/certifications/`, for example:

```md
---
order: 5
name: "Certification Name"
image: "/images/certifications/badge.png" # file in src/assets/certifications/
issuer: "Issuer"
date: "2026"
credentialUrl: "https://example.com/credential"
status: "Active"
tags:
  - Azure
---
```

Only publish certifications that are accurate and safe to share publicly.

## CI And Deployment

- `.github/workflows/ci.yml` runs on every pull request: `astro check`, build and `scripts/check-dist.mjs`. Concurrent runs for the same branch are cancelled.
- `.github/workflows/deploy.yml` builds and publishes to GitHub Pages only from `main` (custom domain in `public/CNAME`).

### Roll back

Revert the merge commit on `main` and push; the deploy workflow republishes the previous version:

```bash
git revert -m 1 <merge-commit-sha>
git push origin main
```

## License

The site code is licensed under the MIT License.

Personal content, project descriptions, articles, profile data, CV material, images, documents, and other assets are not covered by the MIT License and remain all rights reserved unless stated otherwise. See `LICENSE` for details.

## Fonts

Saira, Inter Tight and JetBrains Mono (latin subsets) are self-hosted from `src/assets/fonts/`; all three are distributed under the SIL Open Font License 1.1.
