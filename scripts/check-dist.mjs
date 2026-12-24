#!/usr/bin/env node
// Post-build checks over dist/: internal links and anchors resolve, and no private data leaks into the published site.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const base = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); });
walk(dist);

const textFiles = files.filter((f) => /\.(html|xml|txt|json|webmanifest)$/.test(f));
const html = files.filter((f) => f.endsWith(".html"));
const errors = [];

// 1. private data: e-mail, phone numbers, IPs, private hosts
const forbidden = [
  [/[A-Za-z0-9._%+-]+@(?!media|font-face|keyframes|supports|page|import|view-transition)[A-Za-z0-9-]+\.[A-Za-z]{2,}/g, "e-mail address"],
  [/\+\d{2}[\s.-]?\d{3}[\s.-]?\d{2,3}[\s.-]?\d{2,3}/g, "phone number"],
  [/\b(?:10|127|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}(?:\.\d{1,3})?\b/g, "private IP"],
  [/\.ts\.net|tailscale|localhost|\.internal\b|cfargotunnel/gi, "private host"],
  // Extra private domains are not written in this public repo: pass them as FORBIDDEN_PATTERNS="re1,re2".
  ...(process.env.FORBIDDEN_PATTERNS ?? "").split(",").filter(Boolean).map((p) => [new RegExp(p, "gi"), "forbidden pattern"]),
];
// Public contact addresses the owner chose to publish (product privacy policies). Nothing else is allowed.
const allowedEmails = new Set(["findorum@rafavm.dev"]);
for (const f of textFiles) {
  const s = readFileSync(f, "utf8");
  for (const [re, what] of forbidden) for (const m of s.matchAll(re)) if (!(what === "e-mail address" && allowedEmails.has(m[0]))) errors.push(`${relative(dist, f)}: ${what}: ${m[0]}`);
}

// 2. internal links and anchors
const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const resolve = (path) => {
  let p = decodeURIComponent(path);
  if (base && p.startsWith(base)) p = p.slice(base.length) || "/";
  const candidates = p.endsWith("/") ? [join(dist, p, "index.html")] : [join(dist, p), join(dist, p, "index.html"), join(dist, `${p}.html`)];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};
let checked = 0;
for (const f of html) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url) || url.startsWith("//")) continue;
    const [pathPart, hash] = url.split("#");
    const target = pathPart === "" ? f : pathPart.startsWith("/") ? resolve(pathPart.split("?")[0]) : resolve("/" + relative(dist, join(dirname(f), pathPart.split("?")[0])));
    checked++;
    if (!target) { errors.push(`${relative(dist, f)}: broken link ${url}`); continue; }
    if (hash && target.endsWith(".html") && !idsOf(target).has(hash)) errors.push(`${relative(dist, f)}: missing anchor ${url}`);
  }
  for (const m of s.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (u && !/^https?:/.test(u)) { checked++; if (!resolve(u)) errors.push(`${relative(dist, f)}: broken srcset ${u}`); }
    }
  }
}
console.log(`check-dist: ${html.length} pages, ${checked} internal references, ${textFiles.length} text files scanned`);
if (errors.length) {
  console.error(errors.slice(0, 80).join("\n"));
  console.error(`check-dist: ${errors.length} problem(s)`);
  process.exit(1);
}
console.log("check-dist: OK");
