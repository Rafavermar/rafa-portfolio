/* Loads the hero scene only after first paint, only with WebGL, a ≥ 360 px viewport and no data-saver. */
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
  /* decorative: never competes with the first paint (poster + labels are already readable) */
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const later = () => setTimeout(() => (idle ? idle(start, { timeout: 2000 }) : start()), 1200);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
} else if (scene) {
  scene.classList.add("static");
  const cap = document.getElementById("scap");
  if (cap) cap.textContent = scene.dataset.captionStatic ?? cap.textContent;
}
