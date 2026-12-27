import { getCollection } from "astro:content";
import type { ImageMetadata } from "astro";
import productsData from "../data/products.json";
import updatesData from "../data/updates.json";
import experienceData from "../data/experience.json";
import educationData from "../data/education.json";
import profile from "../data/profile.json";
import { routes, ui, type Lang } from "../i18n/ui";

type L = Record<Lang, string>;
/** Public pages of a private product: the main action (download or open) and, optionally, the product website. */
export type Beta = { title: L; text: L; download: { label: L; url: L }; site?: { label: L; url: L } };
/** Demo video served from public/ (paths without base), with captions and a text equivalent. */
export type Demo = { src: string; poster: string; width: number; height: number; captions: L; title: L; label: L; steps: Record<Lang, string[]>; note: L; post?: UpdateLink };
/** Whole product flow: one sentence per `flow` step, plus optional real screens (src/assets/products, sample data only; one image, or one per language). */
export type How = { steps: Record<Lang, string[]>; note?: L; shots: { image: string | L; caption: L; alt: L }[]; shotsNote: L };
type RawProduct = (typeof productsData)[number];
export type Product = Omit<RawProduct, "beta" | "demo" | "how" | "limits" | "access" | "imageCredit" | "stack" | "privacy" | "atlas"> & { slug: string; /** Plain text, or per language when it has words that change. */ stack: string | L; /** Short credit under the product image (product page only). */ imageCredit?: L; /** Offer "Request access" (private products only). */ access: boolean; how?: How; limits?: Record<Lang, string[]>; /** Path of the product privacy policy page. */ privacy?: L; beta?: Beta; demo?: Demo; /** One line for the shared Atlas page; only the atlases have it. */ atlas?: L };
export const products: Product[] = productsData.map((p) => ({ ...p, access: p.private && (p as { access?: boolean }).access !== false, slug: (p as { slug?: string }).slug ?? p.id, beta: (p as { beta?: Beta }).beta, demo: (p as { demo?: Demo }).demo, how: (p as { how?: How }).how, limits: (p as { limits?: Record<Lang, string[]> }).limits, privacy: (p as { privacy?: L }).privacy, imageCredit: (p as { imageCredit?: L }).imageCredit, atlas: (p as { atlas?: L }).atlas }));
/** Stack line in the page language. */
export const productStack = (p: Product, lang: Lang) => (typeof p.stack === "string" ? p.stack : p.stack[lang]);
export const productById = (id: string) => products.find((p) => p.id === id)!;
/** Optional links to a product's public page and to a public post about it (never instances, hostnames or user data). */
export type UpdateLink = { label: L; url: L };
export type Update = Omit<(typeof updatesData)[number], "link" | "post"> & { link?: UpdateLink; post?: UpdateLink };
export const updates: Update[] = [...(updatesData as Update[])].sort((a, b) => b.date.localeCompare(a.date));
export const experience = experienceData;
export const education = educationData;
export { profile };

const workImages = import.meta.glob<{ default: ImageMetadata }>("../assets/work/*.{jpg,jpeg,png,svg}", { eager: true });

const productImages = import.meta.glob<{ default: ImageMetadata }>("../assets/products/*.webp", { eager: true });
export const productImage = (name: string): ImageMetadata => productImages[`../assets/products/${name}`]!.default;

const certImages = import.meta.glob<{ default: ImageMetadata }>("../assets/certifications/*.png", { eager: true });
export function certImage(path?: string): ImageMetadata | undefined {
  if (!path) return undefined;
  return certImages[`../assets/certifications/${path.split("/").pop()}`]?.default;
}

/** Content files keep their historical "/images/work/x.jpg" paths; resolve them to optimisable assets. */
export function workImage(path?: string): ImageMetadata | undefined {
  if (!path) return undefined;
  const name = path.split("/").pop();
  return workImages[`../assets/work/${name}`]?.default;
}

export async function getProjects() {
  return (await getCollection("projects", (p) => !p.data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}
export async function getArticles() {
  return (await getCollection("articles", (a) => !a.data.draft)).sort((a, b) => (b.data.date ?? "").localeCompare(a.data.date ?? ""));
}
export async function getCertifications() {
  return (await getCollection("certifications", (c) => !c.data.draft)).sort((a, b) => a.data.order - b.data.order);
}

export const year = (d?: string) => (d ? d.slice(0, 4) : "");
export const projectDescription = (lang: Lang, d: { description: string; descriptionEs?: string }) =>
  lang === "es" && d.descriptionEs ? d.descriptionEs : d.description;

export type SearchItem = { g: string; t: string; s: string; k?: string; u: string };

/** Static search index for the ⌘K palette (built at compile time, ~10 KiB). */
export async function searchIndex(lang: Lang, base: (p: string) => string): Promise<SearchItem[]> {
  const t = ui[lang];
  const home = base(routes.home(lang));
  const items: SearchItem[] = [];
  for (const p of products) items.push({ g: t.groups.products, t: p.name, s: p.status[lang], k: `${productStack(p, lang)} ${p.desc[lang]} ${p.kind[lang]}`, u: base(routes.product(lang, p.slug)) });
  for (const j of experience.jobs) items.push({ g: t.groups.experience, t: j.org, s: j.role, k: `${j.stack} ${j[lang]}`, u: `${home}#experience` });
  items.push({ g: t.groups.experience, t: t.earlier, s: experience.earlier.orgs, k: experience.earlier[lang], u: `${home}#experience` });
  for (const p of await getProjects()) {
    const g = p.data.kind === "oss" ? t.groups.oss : p.data.kind === "lab" ? t.groups.lab : t.groups.archive;
    items.push({ g, t: p.data.title, s: p.data.tags.slice(0, 3).join(" · "), k: `${projectDescription(lang, p.data)} ${p.data.stack.join(" ")}`, u: base(routes.project(lang, p.id)) });
  }
  for (const a of await getArticles()) items.push({ g: t.groups.article, t: a.data.title, s: `${year(a.data.date)} · ${a.data.lang.toUpperCase()}`, k: a.data.summary, u: a.data.externalUrl ?? `${home}#work` });
  for (const c of await getCertifications()) items.push({ g: t.groups.cert, t: c.data.name, s: c.data.issuer, u: `${home}#certifications` });
  for (const e of education[lang]) items.push({ g: t.groups.cert, t: e[0], s: e[1], u: `${home}#certifications` });
  t.nav.forEach((n, i) => items.push({ g: t.groups.section, t: n, s: "", u: `${home}#${["products", "updates", "experience", "work", "certifications", "contact"][i]}` }));
  return items;
}
