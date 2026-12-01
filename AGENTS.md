# AGENTS.md

Instructions for future AI coding agents working on this personal website.

## Product Direction

- The owner approved the "concept F" direction (2026-12): readable section structure, square kinetic type (Saira) for names and headings, and one light Three.js scene on the home page only.
- Keep it readable first: the scene is never the only way to reach information, and every visual has a text equivalent.
- Motion stays subtle and respects `prefers-reduced-motion`; nothing hides content.
- Keep the tone expert, honest, practical and evidence-based. No emojis, no buzzwords, no exaggerated claims.
- Spanish copy is Spanish from Spain; technical terms used as-is in Spain (Databricks, pipelines, CI) stay in English.

## Architecture

- Use Astro static generation.
- Use TypeScript where it improves maintainability.
- Use plain CSS in `src/styles/site.css` (no CSS framework).
- Keep dependencies minimal.
- Prefer simple Markdown and JSON content over hardcoded component copy.
- Keep profile data in `src/data/`.
- Keep projects, articles, and certifications in `src/content/`.

## Content Safety

- Do not invent employers, clients, certifications, metrics, awards, or achievements.
- Use explicit pending notes when information is missing.
- Do not commit private source files such as raw CV exports, internal screenshots, confidential diagrams, credentials, or client material.
- The public CVs in `public/documents/` were approved by the owner; never add phone, e-mail or postal address.
- Do not name consultancy clients; describe them generically (for example "a Dutch insurer").
- Private products (Reveia, Takt, Lunar Atlas) never link to instances, private repositories, hostnames or user data.

## Change Discipline

- Make small, reviewable changes.
- Prefer pull requests for meaningful updates.
- Avoid broad rewrites unless requested.
- Keep components generic and content-driven.
- Do not add unnecessary dependencies, frameworks, CMS tools, tracking scripts, or paid-hosting assumptions.
- Preserve GitHub Pages compatibility.

## Deployment

- Do not touch DNS or custom domain configuration unless explicitly asked.
- Document custom-domain steps at a high level only until the site is ready to replace the current public site.
