/* Hero scene: the dotted sphere is the platform; products sit on it with readable labels; Lunar Atlas orbits (not served yet).
   One label per product (server-rendered links, positioned here), back-face labels hidden, simple collision pass with leader lines. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Color, Vector3, BufferGeometry, BufferAttribute, ShaderMaterial,
  Points, Line, LineBasicMaterial, LineDashedMaterial, Mesh, SphereGeometry, MeshBasicMaterial,
} from "three";

const VS = `attribute float aSize;attribute vec3 aColor;uniform float uPR;uniform vec3 uSun;varying float vL;varying float vF;varying vec3 vC;
void main(){vec3 n=normalize((modelMatrix*vec4(position,1.)).xyz);vL=dot(n,uSun);vF=n.z;vC=aColor;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uPR*(3.2/-mv.z);}`;
const FS = `uniform vec3 uDot;uniform float uBase;uniform float uMix;varying float vL;varying float vF;varying vec3 vC;
void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;float sq=max(abs(p.x),abs(p.y));float edge=smoothstep(.5,.36,uMix>.5?d:sq);
float day=smoothstep(-.15,.35,vL);float back=smoothstep(-.3,.15,vF);vec3 col=mix(uDot,vC,uMix);float a=mix(uBase,1.,max(day,uMix*.9))*mix(.02,1.,back)*edge;gl_FragColor=vec4(col,a);}`;

type Label = { id: string; el: HTMLElement; v?: Vector3; center?: boolean; moon?: boolean; w: number; h: number; vis: number; bx: number; by: number; left: boolean; anchor: [number, number] | null };

export function mountGlobe(sceneEl: HTMLElement, lowPower = false) {
  const cv = sceneEl.querySelector("canvas") as HTMLCanvasElement;
  const LB = sceneEl.querySelector("#labels") as HTMLElement;
  const qs = new URLSearchParams(location.search);
  const STILL = qs.has("still");
  /* reduced motion or no GPU: still frames, redrawn only while dragging */
  const reduced = lowPower || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const r = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: STILL });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new Scene();
  const cam = new PerspectiveCamera(30, 1, 0.1, 50);
  cam.position.set(0, 0, 5.3);
  const G = new Group();
  scene.add(G);
  const css = (n: string) => new Color(getComputedStyle(document.documentElement).getPropertyValue(n).trim());
  const SUN = new Vector3(-0.6, 0.5, 0.65).normalize();

  const N = innerWidth < 700 ? 1100 : 1800;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N, rr = Math.sqrt(1 - y * y), th = i * 2.39996323;
    pos.set([Math.cos(th) * rr, y, Math.sin(th) * rr], i * 3);
  }
  const g1 = new BufferGeometry();
  g1.setAttribute("position", new BufferAttribute(pos, 3));
  g1.setAttribute("aSize", new BufferAttribute(new Float32Array(N).fill(5.2), 1));
  g1.setAttribute("aColor", new BufferAttribute(new Float32Array(N * 3), 3));
  const u1 = { uPR: { value: r.getPixelRatio() }, uSun: { value: SUN }, uDot: { value: css("--ink") }, uBase: { value: 0.08 }, uMix: { value: 0 } };
  G.add(new Points(g1, new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u1, transparent: true, depthWrite: false })));

  const hues: Record<string, number> = { reveia: 152, takt: 28, lunar: 220, platform: 268 };
  const MK = [
    { id: "platform", lat: 0, lon: 0, center: true },
    { id: "takt", lat: 24, lon: -28 },
    { id: "reveia", lat: -26, lon: 22 },
  ].map((m) => {
    const a = (m.lat * Math.PI) / 180, b = (m.lon * Math.PI) / 180;
    return { ...m, v: new Vector3(Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)).multiplyScalar(1.015) };
  });
  const mp = new Float32Array(MK.length * 3), ms = new Float32Array(MK.length), mc = new Float32Array(MK.length * 3);
  MK.forEach((m, k) => { mp.set([m.v.x, m.v.y, m.v.z], k * 3); ms[k] = m.center ? 0 : 16; });
  const g2 = new BufferGeometry();
  g2.setAttribute("position", new BufferAttribute(mp, 3));
  g2.setAttribute("aSize", new BufferAttribute(ms, 1));
  g2.setAttribute("aColor", new BufferAttribute(mc, 3));
  const u2 = { uPR: u1.uPR, uSun: u1.uSun, uDot: u1.uDot, uBase: { value: 0.6 }, uMix: { value: 1 } };
  G.add(new Points(g2, new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u2, transparent: true, depthWrite: false })));

  const circle = (rad: number, n: number) => Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * Math.PI * 2; return new Vector3(Math.cos(t) * rad, Math.sin(t) * rad, 0); });
  const rim = new Line(new BufferGeometry().setFromPoints(circle(1, 180)), new LineBasicMaterial({ transparent: true, opacity: 0.3 }));
  scene.add(rim);
  const orbit = new Group();
  orbit.rotation.set(1.22, 0.18, 0.2);
  scene.add(orbit);
  const ob = new Line(new BufferGeometry().setFromPoints(circle(1.36, 240)), new LineDashedMaterial({ dashSize: 0.03, gapSize: 0.05, transparent: true, opacity: 0.4 }));
  ob.computeLineDistances();
  orbit.add(ob);
  const moon = new Mesh(new SphereGeometry(0.07, 24, 24), new MeshBasicMaterial());
  orbit.add(moon);

  function colors() {
    u1.uDot.value = css("--ink");
    rim.material.color = css("--ink3");
    (ob.material as LineDashedMaterial).color = css("--ink3");
    MK.forEach((m, k) => { const c = new Color(`hsl(${hues[m.id]}, 75%, 52%)`); mc.set([c.r, c.g, c.b], k * 3); });
    g2.attributes.aColor.needsUpdate = true;
    moon.material.color = new Color(`hsl(${hues.lunar}, 75%, 60%)`);
  }

  /* labels: reuse the server-rendered links, one per product */
  LB.insertAdjacentHTML("afterbegin", '<svg class="leaders" aria-hidden="true"></svg>');
  const leaders = LB.firstElementChild as SVGElement;
  const labels: Label[] = [...LB.querySelectorAll<HTMLElement>(".lbl")].map((el) => {
    el.classList.remove("fb");
    const id = el.dataset.id!;
    const m = MK.find((x) => x.id === id);
    return { id, el, v: m?.v, center: !!m?.center, moon: id === "lunar", w: 0, h: 0, vis: 1, bx: 0, by: 0, left: false, anchor: null };
  });
  const measure = () => labels.forEach((o) => { const b = (o.el.firstElementChild as HTMLElement).getBoundingClientRect(); o.w = b.width; o.h = b.height; });

  let yaw = qs.has("yaw") ? +qs.get("yaw")! : -0.2, pitch = 0.12, ty = yaw, tp = pitch;
  let drag: { x: number; y: number; yaw: number; p: number } | null = null;
  const t0 = performance.now();
  sceneEl.addEventListener("pointerdown", (e) => {
    if ((e.target as HTMLElement).closest(".lbl")) return;
    drag = { x: e.clientX, y: e.clientY, yaw: ty, p: tp };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    ty = drag.yaw + (e.clientX - drag.x) * 0.006;
    tp = Math.max(-0.6, Math.min(0.6, drag.p + (e.clientY - drag.y) * 0.004));
  });
  addEventListener("pointerup", () => (drag = null));

  const v3 = new Vector3();
  const proj = (v: Vector3, obj: Group | Mesh["parent"]) => {
    v3.copy(v).applyMatrix4((obj as Group).matrixWorld);
    const z = v3.z;
    v3.project(cam);
    return { x: ((v3.x + 1) / 2) * cv.clientWidth, y: ((1 - v3.y) / 2) * cv.clientHeight, z };
  };
  function resize() {
    const w = sceneEl.clientWidth, h = sceneEl.clientHeight;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    measure();
  }

  const GAP = 6;
  function place() {
    const W = cv.clientWidth, H = cv.clientHeight;
    const R = (H * 0.5) / (Math.tan((15 * Math.PI) / 180) * 5.3);
    const boxes: number[][] = [];
    for (const o of labels) {
      const s = o.moon ? proj(moon.position, orbit) : proj(o.v!, G);
      if (o.center) { o.vis = 1; o.bx = W / 2 - o.w / 2; o.by = H * (W < 500 ? 0.84 : 0.87); o.anchor = null; boxes.push([o.bx, o.by, o.w, o.h]); continue; }
      if (o.moon) { const behind = s.z < 0 && Math.hypot(s.x - W / 2, s.y - H / 2) < R * 1.05; o.vis = behind ? 0 : 1; }
      else o.vis = s.z > 0.25 ? 1 : 0; /* only the visible face */
      o.left = s.x > W * 0.6 || (!!o.moon && s.x > W * 0.3);
      o.bx = o.left ? s.x - 14 - o.w : s.x + 14;
      o.by = s.y - o.h / 2;
      o.anchor = [s.x, s.y];
    }
    labels.filter((o) => !o.center && o.vis).sort((a, b) => a.by - b.by).forEach((o) => {
      for (let guard = 0, moved = true; moved && guard < 8; guard++) {
        moved = false;
        for (const b of boxes) {
          if (o.bx < b[0] + b[2] + GAP && o.bx + o.w + GAP > b[0] && o.by < b[1] + b[3] + GAP && o.by + o.h + GAP > b[1]) { o.by = b[1] + b[3] + GAP; moved = true; }
        }
      }
      boxes.push([o.bx, o.by, o.w, o.h]);
    });
    let lines = "";
    for (const o of labels) {
      o.el.classList.toggle("off", !o.vis);
      o.el.style.opacity = String(o.vis);
      o.el.tabIndex = o.vis ? 0 : -1;
      o.el.setAttribute("aria-hidden", String(!o.vis));
      o.el.style.transform = `translate(${o.bx}px,${o.by}px)`;
      if (o.anchor && o.vis) {
        const yy = o.by + o.h / 2, tx = o.left ? o.bx + o.w : o.bx;
        lines += `<path d="M${o.anchor[0]} ${o.anchor[1]} L${o.left ? tx + 8 : tx - 8} ${yy} L${tx} ${yy}"/>`;
      }
    }
    leaders.innerHTML = lines;
  }

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(sceneEl);
  function draw() {
    const t = (performance.now() - t0) / 1000, still = STILL || reduced;
    if (!drag && !still) ty = -0.2 + Math.sin(t * 0.12) * 0.38;
    yaw += (ty - yaw) * (still ? 1 : 0.05);
    pitch += (tp - pitch) * (still ? 1 : 0.05);
    G.rotation.set(pitch, yaw, 0);
    G.updateMatrixWorld();
    const ma = still ? (qs.has("moon") ? +qs.get("moon")! : 3.5) : t * 0.18 + 3.5;
    moon.position.set(Math.cos(ma) * 1.36, Math.sin(ma) * 1.36, 0);
    orbit.updateMatrixWorld();
    rim.quaternion.copy(cam.quaternion);
    r.render(scene, cam);
    place();
  }
  const loop = () => { requestAnimationFrame(loop); if (visible && !document.hidden) draw(); };
  addEventListener("resize", () => { resize(); draw(); });
  addEventListener("pf-theme", () => { colors(); draw(); });
  resize();
  colors();
  document.documentElement.classList.add("webgl");
  document.fonts?.ready.then(() => { measure(); draw(); });
  if (STILL || reduced) { draw(); if (reduced) addEventListener("pointermove", () => { if (drag) requestAnimationFrame(draw); }); }
  else loop();
}
