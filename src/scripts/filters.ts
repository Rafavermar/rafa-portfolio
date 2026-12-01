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
      list.querySelectorAll<HTMLElement>("[data-k]").forEach((it) => (it.hidden = f !== "all" && it.dataset.k !== f));
    });
  });
});
const w = new URLSearchParams(location.search).get("work");
if (w) document.querySelector<HTMLButtonElement>(`[data-filter="work"] [data-f="${w}"]`)?.click();
