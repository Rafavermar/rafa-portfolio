/* Chip filters for the updates log and the work grid. Without JS every item stays visible. */
const vt = (f: () => void) => {
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(f);
  else f();
};
document.querySelectorAll<HTMLElement>("[data-filter]").forEach((group) => {
  const list = document.querySelector<HTMLElement>(`[data-list="${group.dataset.filter}"]`);
  if (!list) return;
  group.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-f]");
    if (!b) return;
    const f = b.dataset.f!;
    vt(() => {
      group.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      list.classList.toggle("filtered", f !== "all");
      list.querySelectorAll<HTMLElement>("[data-k]").forEach((it) => (it.hidden = f !== "all" && it.dataset.k !== f));
    });
  });
});
/* "Show more" in the updates log: CSS keeps the first 6 until the list is open or filtered. */
document.querySelector<HTMLButtonElement>("[data-more]")?.addEventListener("click", () => {
  const list = document.querySelector<HTMLElement>('[data-list="updates"]')!;
  list.classList.add("open");
  list.querySelector<HTMLElement>("li:nth-child(7) a")?.focus();
});
const w = new URLSearchParams(location.search).get("work");
if (w) document.querySelector<HTMLButtonElement>(`[data-filter="work"] [data-f="${w}"]`)?.click();
