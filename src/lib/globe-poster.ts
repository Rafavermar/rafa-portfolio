/* Static poster of the hero globe, computed at build time from the same geometry as the WebGL scene:
   it is the scene's first frame (home view), so it shows at first paint and the live globe replaces it without a jump.
   It is also what browsers without WebGL keep. Units: a 1000×1000 viewBox, like the square canvas. */
import { CAM_Z, FOV, YAW0, PITCH0, SUN, DOT_SIZE, MARK_SIZE, ORBIT_ROT, ORBIT_R, MOON_R, MOON0, HUES, MARKERS, dotCount, dot } from "../scripts/globe-geo";

type V = [number, number, number];
/* three.js Euler "XYZ": v' = Rx · Ry · Rz · v */
function rot([x, y, z]: V, [a, b, c]: V): V {
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  return [x, y, z];
}
const T = Math.tan(((FOV / 2) * Math.PI) / 180);
/* screen position in viewBox units and the depth to the camera */
const proj = ([x, y, z]: V) => { const d = CAM_Z - z; return { X: 500 + (x / (d * T)) * 500, Y: 500 - (y / (d * T)) * 500, d }; };
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const r1 = (n: number) => Math.round(n * 10) / 10;
const HOME: V = [PITCH0, YAW0, 0];
/* the scene's points shader writes three.js's linear colour values without sRGB encoding: do the same here */
function linearHsl(h: number, s: number, l: number) {
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const c = (n: number) => { const v = l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return Math.round((v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * 255); };
  return `rgb(${c(0)} ${c(8)} ${c(4)})`;
}

/* same lighting as the fragment shader: day side, faded back face */
function shade(p: V, base: number, mixed: number) {
  const l = Math.hypot(...p), n = p.map((x) => x / l) as V;
  const day = smooth(-0.15, 0.35, n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]);
  return mix(base, 1, Math.max(day, mixed * 0.9)) * mix(0.02, 1, smooth(-0.3, 0.15, n[2]));
}

/* dots grouped by opacity and size: one path of zero-length square-capped strokes per group (size in CSS px, like gl_PointSize) */
function dots(n: number, cls: string) {
  const groups = new Map<string, number[][]>();
  for (let i = 0; i < n; i++) {
    const p = rot(dot(i, n), HOME), a = shade(p, 0.08, 0);
    if (a < 0.03) continue;
    const { X, Y, d } = proj(p);
    const k = `${Math.round(a * 20) / 20}|${Math.round(((DOT_SIZE * 3.2) / d) * 0.86 * 4) / 4}`;
    groups.set(k, [...(groups.get(k) ?? []), [Math.round(X), Math.round(Y)]]);
  }
  /* relative moves keep the numbers short */
  const path = (pts: number[][]) => pts.map(([x, y], i) => (i ? `m${x - pts[i - 1][0]} ${y - pts[i - 1][1]}h0` : `M${x} ${y}h0`)).join("").replace(/ -/g, "-");
  return `<g class="${cls}">${[...groups].map(([k, pts]) => { const [a, w] = k.split("|"); return `<path d="${path(pts)}" opacity="${a}" stroke-width="${w}"/>`; }).join("")}</g>`;
}

export function globePoster() {
  const R = 500 / (CAM_Z * T);
  /* orbit: dashes of 0.03 every 0.08 world units, like LineDashedMaterial */
  const orbitAt = (s: number) => proj(rot([Math.cos(s / ORBIT_R) * ORBIT_R, Math.sin(s / ORBIT_R) * ORBIT_R, 0], ORBIT_ROT));
  let orbit = "";
  for (let s = 0; s < 2 * Math.PI * ORBIT_R; s += 0.08) { const a = orbitAt(s), b = orbitAt(Math.min(s + 0.03, 2 * Math.PI * ORBIT_R)); orbit += `M${Math.round(a.X)} ${Math.round(a.Y)}L${Math.round(b.X)} ${Math.round(b.Y)}`; }
  const moonW = rot([Math.cos(MOON0) * ORBIT_R, Math.sin(MOON0) * ORBIT_R, 0], ORBIT_ROT), moon = proj(moonW);
  const marks = MARKERS.filter((m) => !m.center).map((m) => {
    const p = rot(m.p, HOME), { X, Y, d } = proj(p);
    return `<path d="M${r1(X)} ${r1(Y)}h0" stroke="${linearHsl(HUES[m.id], 0.75, 0.52)}" opacity="${shade(p, 0.6, 1).toFixed(2)}" stroke-width="${r1(((MARK_SIZE * 3.2) / d) * 0.86)}"/>`;
  }).join("");
  const svg = `<svg class="poster" viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">`
    + `<circle class="ln rim" cx="500" cy="500" r="${r1(R)}"/><path class="ln orb" d="${orbit}"/>`
    + `<circle cx="${r1(moon.X)}" cy="${r1(moon.Y)}" r="${r1((MOON_R / (moon.d * T)) * 500)}" fill="hsl(${HUES.lunar} 75% 60%)"/>`
    + `<g class="dots">${dots(dotCount(true), "d1")}${dots(dotCount(false), "d2")}</g><g class="mk">${marks}</g></svg>`;

  /* label anchors at the home view (percent of the square scene), as place() in globe.ts computes them */
  const labels: Record<string, { x: number; y: number; left: boolean; vis: boolean }> = {};
  for (const m of MARKERS) {
    if (m.center) continue;
    const p = rot(m.p, HOME), { X, Y } = proj(p);
    labels[m.id] = { x: r1(X / 10), y: r1(Y / 10), left: X > 600, vis: p[2] > 0.25 };
  }
  labels.lunar = { x: r1(moon.X / 10), y: r1(moon.Y / 10), left: moon.X > 300, vis: !(moonW[2] < 0 && Math.hypot(moon.X - 500, moon.Y - 500) < R * 1.05) };
  return { svg, labels };
}
