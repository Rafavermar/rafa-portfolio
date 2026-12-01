/* Shared page chrome: theme, language preference, ⌘K palette, active section, kinetic type. */
const root = document.documentElement;
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* theme */
const themeBtn = document.querySelector<HTMLButtonElement>("[data-toggle-theme]");
function syncTheme() {
  const dark = root.dataset.theme === "dark";
  if (!themeBtn) return;
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeBtn.setAttribute("aria-label", dark ? themeBtn.dataset.toLight! : themeBtn.dataset.toDark!);
}
themeBtn?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  store.set("pf-theme", root.dataset.theme);
  syncTheme();
  window.dispatchEvent(new CustomEvent("pf-theme"));
});
syncTheme();

/* language: remember the choice and keep the current section */
document.querySelectorAll<HTMLAnchorElement>("[data-set-lang]").forEach((a) =>
  a.addEventListener("click", () => {
    store.set("pf-lang", a.dataset.setLang!);
    if (location.hash && !a.href.includes("#")) a.href += location.hash;
  }),
);

/* ⌘K palette */
type Item = { g: string; t: string; s: string; k?: string; u: string };
const pal = document.getElementById("pal") as HTMLDialogElement | null;
const pq = document.getElementById("pq") as HTMLInputElement | null;
const pl = document.getElementById("pl") as HTMLUListElement | null;
const data = JSON.parse(document.getElementById("search-data")?.textContent ?? '{"items":[]}') as { none: string; items: Item[] };
let idx = 0;
let res: Item[] = [];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
function list() {
  if (!pq || !pl) return;
  const q = norm(pq.value.trim());
  res = data.items.filter((x) => !q || norm(`${x.t} ${x.s} ${x.k ?? ""} ${x.g}`).includes(q));
  idx = Math.min(idx, Math.max(0, res.length - 1));
  let g = "";
  pl.innerHTML = res.length
    ? res.map((x, i) => {
        const head = x.g !== g ? `<li class="g" role="presentation">${esc(x.g)}</li>` : "";
        g = x.g;
        return `${head}<li class="o" role="option" id="o${i}" data-o="${i}" aria-selected="${i === idx}"><span>${esc(x.t)}</span><small>${esc(x.s)}</small></li>`;
      }).join("")
    : `<li class="empty">${esc(data.none)}</li>`;
  pq.setAttribute("aria-activedescendant", res.length ? `o${idx}` : "");
  pl.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
}
function go(i: number) {
  const it = res[i];
  if (!it) return;
  pal?.close();
  location.href = it.u;
}
export function openPal(q = "") {
  if (!pal || !pq || pal.open) return;
  pq.value = q;
  idx = 0;
  list();
  pal.showModal();
  pq.focus();
}
document.querySelectorAll("[data-pal]").forEach((b) => b.addEventListener("click", () => openPal()));
addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal?.open ? pal.close() : openPal(); }
  else if (e.key === "/" && !pal?.open && !/input|textarea|select/i.test((document.activeElement as HTMLElement)?.tagName ?? "")) { e.preventDefault(); openPal(); }
});
pq?.addEventListener("input", () => { idx = 0; list(); });
pq?.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { idx = Math.min(res.length - 1, idx + 1); list(); e.preventDefault(); }
  if (e.key === "ArrowUp") { idx = Math.max(0, idx - 1); list(); e.preventDefault(); }
  if (e.key === "Enter") { e.preventDefault(); go(idx); }
});
pl?.addEventListener("click", (e) => { const o = (e.target as HTMLElement).closest<HTMLElement>("[data-o]"); if (o) go(+o.dataset.o!); });
pal?.addEventListener("click", (e) => { if (e.target === pal) pal.close(); });
const qs = new URLSearchParams(location.search);
if (qs.has("pal")) setTimeout(() => openPal(qs.get("q") ?? ""), 60);

/* active section in the nav (home only) */
const secs = [...document.querySelectorAll<HTMLElement>("main section[id]")].filter((s) => document.querySelector(`[data-sec="${s.id}"]`));
if (secs.length) {
  const mark = (id: string) => document.querySelectorAll<HTMLElement>("[data-sec]").forEach((a) => {
    if (a.dataset.sec === id) { a.setAttribute("aria-current", "true"); if (a.closest(".subnav")) a.scrollIntoView({ inline: "nearest", block: "nearest" }); }
    else a.removeAttribute("aria-current");
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && mark(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => io.observe(s));
}

/* kinetic square type: Saira wght + wdth react to the pointer (fine pointers only) */
const kin = [...document.querySelectorAll<HTMLElement>("[data-kinetic]")];
if (kin.length) {
  for (const el of kin) {
    const text = el.textContent ?? "";
    el.innerHTML = `<span class="sr">${esc(text)}</span>` + [...text].map((c) => `<span class="ch" aria-hidden="true">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
  }
  const chars = kin.flatMap((el) => [...el.querySelectorAll<HTMLElement>(".ch")]);
  const force = qs.has("px");
  let px = -1e4, py = -1e4, raf = 0;
  const frame = () => {
    raf = 0;
    for (const c of chars) {
      const r = c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const k = Math.max(0, 1 - Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)) / 300);
      c.style.fontVariationSettings = k ? `"wght" ${300 + k * 480},"wdth" ${92 + k * 33}` : "";
      c.style.color = k > 0.8 ? "var(--acc)" : "";
    }
  };
  if (force || (matchMedia("(pointer:fine)").matches && !reducedMotion())) {
    addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; raf ||= requestAnimationFrame(frame); }, { passive: true });
  }
  if (!reducedMotion() && !qs.has("still")) {
    const nm = [...document.querySelectorAll<HTMLElement>("h1 .ch")];
    nm.forEach((c, i) => {
      setTimeout(() => (c.style.fontVariationSettings = `"wght" 760,"wdth" 125`), 120 + i * 45);
      setTimeout(() => (c.style.fontVariationSettings = ""), 520 + i * 45);
    });
  }
  if (force) { px = +qs.get("px")!; py = +qs.get("py")!; setTimeout(frame, 300); }
}
