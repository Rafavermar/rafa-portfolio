/* Hero scene: the dotted sphere is the platform; products sit on it with readable labels; Lunar Atlas orbits (served apart, at its own address).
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

type Label = {
  id: string; el: HTMLElement; v?: Vector3; center?: boolean; moon?: boolean; w: number; h: number; vis: number; bx: number; by: number; left: boolean; anchor: [number, number] | null;
  /* last values written to the DOM: only touch it when something changed */
  pv: number; pt: string; pd: string; path?: SVGPathElement;
};

export function mountGlobe(sceneEl: HTMLElement, lowPower = false) {
  const cv = sceneEl.querySelector("canvas") as HTMLCanvasElement;
  const LB = sceneEl.querySelector("#labels") as HTMLElement;
  const qs = new URLSearchParams(location.search);
  const STILL = qs.has("still");
  /* reduced motion or no GPU: still frames, redrawn only while dragging */
  const reduced = lowPower || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const still = STILL || reduced;
  /* phones/tablets: cheaper pixels (DPR ≤ 1.5, no MSAA), fewer dots, lighter moon */
  const mobile = matchMedia("(pointer: coarse)").matches || innerWidth < 700;
  const r = new WebGLRenderer({ canvas: cv, antialias: !mobile, alpha: true, preserveDrawingBuffer: STILL, powerPreference: "low-power" });
  r.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  const scene = new Scene();
  const cam = new PerspectiveCamera(30, 1, 0.1, 50);
  cam.position.set(0, 0, 5.3);
  const G = new Group();
  scene.add(G);
  const css = (n: string) => new Color(getComputedStyle(document.documentElement).getPropertyValue(n).trim());
  const SUN = new Vector3(-0.6, 0.5, 0.65).normalize();

  const N = mobile ? 900 : 1800;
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

  const hues: Record<string, number> = { reveia: 152, takt: 28, quorum: 184, lunar: 220, platform: 268 };
  const MK = [
    { id: "platform", lat: 0, lon: 0, center: true },
    { id: "takt", lat: 24, lon: -28 },
    { id: "quorum", lat: 2, lon: -40 },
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
  const moon = new Mesh(new SphereGeometry(0.07, mobile ? 14 : 24, mobile ? 10 : 24), new MeshBasicMaterial());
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
    return { id, el, v: m?.v, center: !!m?.center, moon: id === "lunar", w: 0, h: 0, vis: 1, bx: 0, by: 0, left: false, anchor: null, pv: -1, pt: "", pd: "" };
  });
  /* one reusable leader path per label: per frame only its d attribute changes, and only when it moves */
  for (const o of labels) if (!o.center) o.path = leaders.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "path"));
  const measure = () => labels.forEach((o) => { const b = (o.el.firstElementChild as HTMLElement).getBoundingClientRect(); o.w = b.width; o.h = b.height; });

  /* Rotation state. Input handlers only accumulate deltas; all work happens in the next animation frame.
     After release the globe keeps its velocity and slows down (×0.9 per 60 Hz frame); once idle it eases back to the gentle sway. */
  const YAW0 = qs.has("yaw") ? +qs.get("yaw")! : -0.2, PITCH0 = 0.12;
  let yaw = YAW0, pitch = PITCH0, vYaw = 0, vPitch = 0, dx = 0, dy = 0, idleSince = -1e9, swayT = 0;
  const TAU = Math.PI * 2, KY = 0.006, KP = 0.004, DAMP = 0.9, SLOP = 8;
  type Drag = { id: number; x: number; y: number; on: boolean };
  let drag: Drag | null = null;
  const t0 = performance.now();
  let last = t0;
  /* touch-action: pan-y on the canvas leaves vertical swipes to the browser (page scroll, then pointercancel);
     a gesture becomes a rotation only once it is clearly horizontal. Mouse and pen rotate immediately. */
  /* a drag may start on the globe or on a label (labels also pan-y; a plain tap/click still opens the link) */
  sceneEl.addEventListener("pointerdown", (e) => {
    if (drag || (e.pointerType === "mouse" && (e.button !== 0 || (e.target as HTMLElement).closest(".lbl")))) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, on: e.pointerType !== "touch" };
    if (drag.on) start(e);
  });
  const start = (e: PointerEvent) => {
    try { cv.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    vYaw = vPitch = 0;
    wake();
  };
  /* listeners on the scene: a touch that starts on a label is implicitly captured by it until the drag starts */
  sceneEl.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const mx = e.clientX - drag.x, my = e.clientY - drag.y;
    if (!drag.on) {
      if (Math.abs(my) > SLOP && Math.abs(my) >= Math.abs(mx)) { drag = null; return; } /* vertical: the page scrolls */
      if (Math.abs(mx) <= SLOP) return;
      drag.on = true;
      start(e);
    }
    dx += mx; dy += my;
    drag.x = e.clientX; drag.y = e.clientY;
  });
  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.on) idleSince = performance.now();
    if (still) vYaw = vPitch = 0; /* reduced motion: the globe stops with the finger */
    drag = null;
    wake();
  };
  sceneEl.addEventListener("pointerup", end);
  sceneEl.addEventListener("pointercancel", end);
  cv.addEventListener("lostpointercapture", end);

  /* advance the rotation by dt (ms); returns false when nothing moves (render can sleep) */
  function step(now: number, dt: number, still: boolean) {
    const f = Math.min(dt, 100) / (1000 / 60);
    if (drag?.on) {
      const ay = dx * KY, ap = dy * KP;
      dx = dy = 0;
      yaw += ay;
      pitch = Math.max(-0.6, Math.min(0.6, pitch + ap));
      /* velocity per 60 Hz frame, smoothed so a single uneven event does not fling the globe */
      vYaw = vYaw * 0.6 + (ay / f) * 0.4;
      vPitch = vPitch * 0.6 + (ap / f) * 0.4;
      return true;
    }
    dx = dy = 0;
    if (Math.abs(vYaw) > 1e-4 || Math.abs(vPitch) > 1e-4) {
      yaw += vYaw * f;
      pitch = Math.max(-0.6, Math.min(0.6, pitch + vPitch * f));
      const d = Math.pow(DAMP, f);
      vYaw *= d; vPitch *= d;
      if (Math.abs(vYaw) <= 1e-4 && Math.abs(vPitch) <= 1e-4) { vYaw = vPitch = 0; idleSince = now; }
      return true;
    }
    if (still) return false;
    /* idle: gentle sway around the home view; after a drag, ease back to it slowly */
    swayT += dt / 1000;
    const k = Math.min(1, Math.max(0, (now - idleSince - 2500) / 4000));
    const ease = 1 - Math.pow(1 - 0.012 * k, f);
    const off = YAW0 + Math.sin(swayT * 0.12) * 0.38 - yaw;
    yaw += (off - Math.round(off / TAU) * TAU) * ease; /* shortest way back, never unwinds whole turns */
    pitch += (PITCH0 - pitch) * ease;
    return true;
  }

  const v3 = new Vector3();
  const proj = (v: Vector3, obj: Group | Mesh["parent"]) => {
    v3.copy(v).applyMatrix4((obj as Group).matrixWorld);
    const z = v3.z;
    v3.project(cam);
    return { x: ((v3.x + 1) / 2) * W, y: ((1 - v3.y) / 2) * H, z };
  };
  /* layout is read only on resize/font load, never inside the frame loop */
  let W = 1, H = 1, X = 0, VW = 1; /* X: distance from the scene to the left edge of the screen; VW: viewport width without scrollbar */
  function resize() {
    const w = sceneEl.clientWidth, h = sceneEl.clientHeight;
    W = cv.clientWidth || w; H = cv.clientHeight || h;
    X = sceneEl.getBoundingClientRect().left;
    VW = document.documentElement.clientWidth;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    measure();
  }

  const GAP = 6;
  function place() {
    const R = (H * 0.5) / (Math.tan((15 * Math.PI) / 180) * 5.3);
    const boxes: number[][] = [];
    for (const o of labels) {
      const s = o.moon ? proj(moon.position, orbit) : proj(o.v!, G);
      if (o.center) { o.vis = 1; o.bx = W / 2 - o.w / 2; o.by = H * (W < 500 ? 0.84 : 0.87); o.anchor = null; boxes.push([o.bx, o.by, o.w, o.h]); continue; }
      if (o.moon) { const behind = s.z < 0 && Math.hypot(s.x - W / 2, s.y - H / 2) < R * 1.05; o.vis = behind ? 0 : 1; }
      else o.vis = s.z > 0.25 ? 1 : 0; /* only the visible face */
      o.left = s.x > W * 0.6 || (!!o.moon && s.x > W * 0.3);
      if (X + s.x - 14 - o.w < 8) o.left = false; /* no room on the left: keep the whole label on screen */
      else if (!o.left && X + s.x + 14 + o.w > VW - 8) o.left = true; /* same on the right (narrow desktop widths) */
      o.bx = o.left ? s.x - 14 - o.w : s.x + 14;
      o.bx = Math.min(o.bx, VW - 8 - X - o.w); /* last resort: never past the right edge of the screen */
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
    for (const o of labels) {
      if (o.vis !== o.pv) {
        o.pv = o.vis;
        o.el.classList.toggle("off", !o.vis);
        o.el.style.opacity = String(o.vis);
        o.el.tabIndex = o.vis ? 0 : -1;
        o.el.setAttribute("aria-hidden", String(!o.vis));
      }
      const tr = `translate3d(${o.bx.toFixed(1)}px,${o.by.toFixed(1)}px,0)`;
      if (tr !== o.pt) { o.pt = tr; o.el.style.transform = tr; }
      let d = "";
      if (o.anchor && o.vis) {
        const yy = o.by + o.h / 2, tx = o.left ? o.bx + o.w : o.bx;
        d = `M${o.anchor[0].toFixed(1)} ${o.anchor[1].toFixed(1)}L${(o.left ? tx + 8 : tx - 8).toFixed(1)} ${yy.toFixed(1)}L${tx.toFixed(1)} ${yy.toFixed(1)}`;
      }
      if (o.path && d !== o.pd) { o.pd = d; o.path.setAttribute("d", d); }
    }
  }

  function draw(now = performance.now()) {
    const t = (now - t0) / 1000;
    G.rotation.set(pitch, yaw, 0);
    G.updateMatrixWorld();
    const ma = still ? (qs.has("moon") ? +qs.get("moon")! : 3.5) : t * 0.18 + 3.5;
    moon.position.set(Math.cos(ma) * 1.36, Math.sin(ma) * 1.36, 0);
    orbit.updateMatrixWorld();
    rim.quaternion.copy(cam.quaternion);
    r.render(scene, cam);
    place();
  }

  /* one rAF chain, only while it is useful: on screen, tab visible, and (in still mode) only while dragging */
  let visible = true, raf = 0;
  function frame(now: number) {
    raf = 0;
    const dt = now - last;
    last = now;
    const moving = step(now, dt, still);
    if (moving || !still) draw(now);
    if (visible && !document.hidden && (!still || moving || drag)) raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function sleep() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else sleep(); }).observe(sceneEl);
  document.addEventListener("visibilitychange", () => (document.hidden ? sleep() : wake()));
  addEventListener("resize", () => { resize(); draw(); });
  addEventListener("pf-theme", () => { colors(); draw(); });
  resize();
  colors();
  document.documentElement.classList.add("webgl");
  document.fonts?.ready.then(() => { measure(); draw(); });
  draw();
  if (!still) wake();
}
