import { defineConfig } from "astro/config";

const repositoryName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "rafa-site";
const isUserOrOrgPage = repositoryName.endsWith(".github.io");

const base =
  process.env.BASE_PATH ??
  (process.env.GITHUB_ACTIONS === "true" && !isUserOrOrgPage
    ? `/${repositoryName}`
    : "/");

const site = process.env.SITE_URL ?? "https://rafael-vera-maranon.com";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  // Astro 7 defaults to "jsx", which drops the spaces between inline elements.
  compressHTML: true,
  build: {
    // The whole stylesheet is ~25 KiB: inlining it removes the render-blocking request.
    inlineStylesheets: "always",
  },
  // Vite 8 minifies with Lightning CSS, which moves font-variation-settings before the
  // font shorthand and so resets it (parcel-bundler/lightningcss#1433).
  vite: { build: { cssMinify: false } },
  // Old single-language routes keep working (links from Medium, LinkedIn and search results).
  redirects: {
    "/projects/": "/en/projects/",
    "/projects/[slug]": "/en/projects/[slug]",
    "/about/": "/en/#experience",
    "/writing/": "/en/#work",
    "/certifications/": "/en/#certifications",
    "/contact/": "/en/#contact",
    "/expertise/": "/en/#experience",
    // Quorum Radar was renamed Findorum. Installed apps link to the old privacy pages: keep these.
    "/es/productos/quorum-radar/": "/es/productos/findorum/",
    "/en/products/quorum-radar/": "/en/products/findorum/",
    "/es/productos/quorum-radar/privacidad/": "/es/productos/findorum/privacidad/",
    "/en/products/quorum-radar/privacy/": "/en/products/findorum/privacy/",
  },
});
