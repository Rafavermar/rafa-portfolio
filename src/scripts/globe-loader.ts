/* Loads the hero scene after first paint, only with WebGL, a ≥ 360 px viewport and no data-saver.
   Until then (and without WebGL) the server-rendered poster is the scene's first frame, with its labels in place. */
const scene = document.getElementById("scene");
const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
const qs = new URLSearchParams(location.search);
/* WebGL support, and whether it is a software rasteriser (no GPU): then the scene renders still frames only. */
let lowPower = false;
const webgl = (() => {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    lowPower = /swiftshader|llvmpipe|software|basic render/i.test(renderer);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
})();
if (scene && webgl && innerWidth >= 360 && !nav.connection?.saveData && !qs.has("nogl")) {
  const start = () => import("./globe").then((m) => m.mountGlobe(scene, lowPower));
  /* the poster is already the scene's first frame: create the WebGL context only once the page has settled
     (earlier, shader compilation blocks the main thread while the intro still paints) */
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const later = () => setTimeout(() => (idle ? idle(start, { timeout: 2000 }) : start()), 1200);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
} else if (scene) {
  scene.classList.add("static");
  const cap = document.getElementById("scap");
  if (cap) cap.textContent = scene.dataset.captionStatic ?? cap.textContent;
}
/* poster labels sit at their home-view anchors (CSS); like the scene's place(), flip one that would leave the screen
   and move down one that would overlap another (6 px gap) */
function fit() {
  const vw = document.documentElement.clientWidth;
  const ls = [...document.querySelectorAll<HTMLElement>("#scene .lbl.fb")];
  const tag = (l: HTMLElement) => l.firstElementChild!.getBoundingClientRect();
  for (const l of ls) {
    l.style.marginTop = "";
    if (l.classList.contains("center")) continue;
    const r = tag(l);
    if (r.right > vw - 8) l.classList.add("l");
    else if (r.left < 8) l.classList.remove("l");
  }
  const boxes = ls.filter((l) => l.classList.contains("center")).map(tag);
  for (const [l, r] of ls.filter((l) => !l.classList.contains("center")).map((l) => [l, tag(l)] as const).sort((a, b) => a[1].top - b[1].top)) {
    let y = r.top;
    for (let guard = 0, moved = true; moved && guard < 8; guard++) {
      moved = false;
      for (const b of boxes) if (r.left < b.right + 6 && r.right + 6 > b.left && y < b.bottom + 6 && y + r.height + 6 > b.top) { y = b.bottom + 6; moved = true; }
    }
    if (y !== r.top) l.style.marginTop = `${y - r.top}px`;
    boxes.push(new DOMRect(r.left, y, r.width, r.height));
  }
}
fit();
document.fonts?.ready.then(fit);
