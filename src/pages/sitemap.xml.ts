import type { APIRoute } from "astro";
import { products, getProjects } from "../lib/content";
import { routes, locales, other } from "../i18n/ui";
import { withBase } from "../lib/paths";
import { privacyPaths } from "../data/quorum-radar-privacy";

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(withBase(p), site).href;
  const projects = await getProjects();
  const pairs: [string, string][] = [];
  for (const l of locales) {
    pairs.push([routes.home(l), routes.home(other(l))]);
    pairs.push([routes.atlas(l), routes.atlas(other(l))]);
    pairs.push([routes.archive(l), routes.archive(other(l))]);
    for (const p of products) pairs.push([routes.product(l, p.slug), routes.product(other(l), p.slug)]);
    for (const p of projects) pairs.push([routes.project(l, p.id), routes.project(other(l), p.id)]);
    pairs.push([privacyPaths[l], privacyPaths[other(l)]]);
  }
  const body = pairs
    .map(([u, alt]) => {
      const lang = u.startsWith("/es/") ? "es" : "en";
      const [en, es] = lang === "en" ? [u, alt] : [alt, u];
      return `<url><loc>${abs(u)}</loc><xhtml:link rel="alternate" hreflang="en" href="${abs(en)}"/><xhtml:link rel="alternate" hreflang="es" href="${abs(es)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(en)}"/></url>`;
    })
    .join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`, {
    headers: { "Content-Type": "application/xml" },
  });
};
