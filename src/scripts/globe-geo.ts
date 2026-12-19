/* Geometry of the hero globe, shared by the WebGL scene (globe.ts) and the static poster rendered at build time
   (src/lib/globe-poster.ts), so the poster is the first frame of the scene. No three.js here. */
export const CAM_Z = 5.3, FOV = 30;
export const YAW0 = -0.2, PITCH0 = 0.12; /* home view */
export const SUN: [number, number, number] = (() => { const v = [-0.6, 0.5, 0.65], l = Math.hypot(...v); return v.map((x) => x / l) as [number, number, number]; })();
export const DOT_SIZE = 5.2, MARK_SIZE = 16;
export const ORBIT_ROT: [number, number, number] = [1.22, 0.18, 0.2], ORBIT_R = 1.36, MOON_R = 0.07, MOON0 = 3.5;
export const HUES: Record<string, number> = { reveia: 152, takt: 28, quorum: 184, lunar: 220, mars: 6, platform: 268 };
export const MARKERS = [
  { id: "platform", lat: 0, lon: 0, center: true },
  { id: "takt", lat: 24, lon: -28 },
  { id: "quorum", lat: 2, lon: -40 },
  { id: "reveia", lat: -26, lon: 22 },
  { id: "mars", lat: 42, lon: 20 },
].map((m) => {
  const a = (m.lat * Math.PI) / 180, b = (m.lon * Math.PI) / 180;
  return { ...m, p: [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)].map((x) => x * 1.015) as [number, number, number] };
});
/* evenly spread dots (Fibonacci sphere): fewer on phones and tablets */
export const dotCount = (mobile: boolean) => (mobile ? 900 : 1800);
export function dot(i: number, n: number): [number, number, number] {
  const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), th = i * 2.39996323;
  return [Math.cos(th) * r, y, Math.sin(th) * r];
}
