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
  build: {
    // The whole stylesheet is ~25 KiB: inlining it removes the render-blocking request.
    inlineStylesheets: "always",
  },
  // Old single-language routes keep working (links from Medium, LinkedIn and search results).
  redirects: {
    "/projects/": "/en/projects/",
    "/projects/[slug]": "/en/projects/[slug]",
    "/about/": "/en/#experience",
    "/writing/": "/en/#work",
    "/certifications/": "/en/#certifications",
    "/contact/": "/en/#contact",
    "/expertise/": "/en/#experience",
  },
});
