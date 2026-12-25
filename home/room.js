/* The Workspace from the app, small enough for the website. Same furniture, same seats, same camera. */
const { sin, cos, PI, max, min, abs, hypot } = Math;
const C = { floor: "#1c1c1c", rug: "#262626", cream: "#EFE5D7", yellow: "#FFD886", green: "#88B49B", sofa: "#2F6B57", orange: "#F67A3E", blue: "#99B8F1", pink: "#F9A3CA", purple: "#8E5A80", chair: "#5c5c5c", base: "#6a6a6a", leaf: "#6d9c82" };
const H = PI / 2;
// where each seat is, which way it faces, the colour its chair turns when taken, and how far the room turns to show it
const SEATS = {
  a0: [-3.15, -4.2, 1, C.orange, 0.5], a1: [-3.15, -2.3, 1, C.blue, 0.5], a2: [-3.15, -0.4, 1, C.yellow, 0.5],
  b0: [-0.75, -4.2, -1, C.green, -0.35], b1: [-0.75, -2.3, -1, C.orange, -0.35], b2: [-0.75, -0.4, -1, C.purple, -0.35],
  c0: [1.2, -3.7, 1, C.blue, 0.4], c1: [3.5, -3.7, -1, C.orange, -0.4], d: [2.15, -0.35, 1, C.yellow, 0.42],
  s0: [-2.25, 3.35, 0, 0, 0.35], s1: [-0.7, 3.35, 0, 0, 0.15], s2: [0.85, 3.35, 0, 0, -0.2],
};
const label = (k) => ({ a: "at the long table", b: "at the long table", c: "at the round table", d: "at the desk", s: "on the sofa" })[k[0]];
const shade = (hex, k) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) * k | 0)})`;
const mix = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");

/* ---- furniture: everything is a rounded slab or a round thing, standing flat ---- */
const things = [];
const add = (base, top, y0, y1, color, extra) => {
  const xs = [...base, ...top].map((p) => p[0]), zs = [...base, ...top].map((p) => p[1]);
  things.push({ base, top, y0, y1, color, x0: min(...xs), x1: max(...xs), z0: min(...zs), z1: max(...zs), ...extra });
};
const slab = (w, d, h, r, color, x, y, z, turn = 0, extra) => {
  const p = [];
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b], q) => {
    for (let i = 0; i <= 6; i += 1) {
      const t = (q + i / 6) * H, px = a * (w / 2 - r) + r * cos(t), pz = b * (d / 2 - r) + r * sin(t);
      p.push([x + px * cos(turn) + pz * sin(turn), z - px * sin(turn) + pz * cos(turn)]);
    }
  });
  add(p, p, y, y + h, color, extra);
};
const round = (r1, r0, h, color, x, y, z, extra) => {
  const ring = (r) => Array.from({ length: 28 }, (_, i) => [x + r * cos(i * PI / 14), z + r * sin(i * PI / 14)]);
  add(ring(r0), ring(r1), y, y + h, color, extra);
};
slab(8.7, 12.4, 0.35, 1.1, C.floor, 0, -0.35, 0, 0, { flat: 1 });
slab(3.9, 6.7, 0.012, 0.7, C.rug, -1.95, 0, -2.3, 0, { flat: 2 });
slab(6.3, 3.4, 0.012, 0.7, C.rug, -0.45, 0, 4, 0, { flat: 2 });
slab(1.5, 5.9, 0.12, 0.35, C.cream, -1.95, 0.8, -2.3);
[[-2.35, -4.7], [-1.55, -4.7], [-2.35, 0.1], [-1.55, 0.1]].forEach(([x, z]) => round(0.05, 0.05, 0.79, "#a89f92", x, 0.013, z));
round(0.98, 0.98, 0.12, C.yellow, 2.35, 0.8, -3.7);
round(0.09, 0.09, 0.74, "#a88a4b", 2.35, 0.05, -3.7); round(0.45, 0.45, 0.05, "#a88a4b", 2.35, 0, -3.7);
slab(1.05, 1.9, 0.12, 0.25, C.green, 3.15, 0.8, -0.35);
round(0.05, 0.05, 0.79, "#5f8570", 3.15, 0, -1); round(0.05, 0.05, 0.79, "#5f8570", 3.15, 0, 0.3);
slab(4.98, 0.87, 0.48, 0.2, C.sofa, -0.7, 0.02, 3.2); slab(5.4, 0.42, 1.15, 0.2, C.sofa, -0.7, 0.02, 2.55);
slab(0.42, 1.08, 0.78, 0.2, C.sofa, -3.35, 0.02, 3.31); slab(0.42, 1.08, 0.78, 0.2, C.sofa, 1.95, 0.02, 3.31);
slab(2.5, 0.85, 0.1, 0.4, C.orange, -0.7, 0.4, 4.85);
round(0.05, 0.05, 0.38, "#a8512a", -1.55, 0.013, 4.85); round(0.05, 0.05, 0.38, "#a8512a", 0.15, 0.013, 4.85);
round(0.42, 0.42, 0.06, C.cream, 3.15, 0, 3.3); round(0.04, 0.04, 2.08, C.cream, 3.15, 0.06, 3.3); round(0.34, 0.62, 0.62, C.yellow, 3.15, 2.15, 3.3, { glow: 1 });
round(0.34, 0.26, 0.52, C.orange, -3.5, 0.013, 1.65); things.push({ plant: 1, x0: -3.9, x1: -3.1, z0: 1.25, z1: 2.05, y0: 0.54, y1: 1.5 });
[[-1.95, 0.92, -3.3, C.orange], [-1.9, 0.92, -1.35, C.blue], [2.35, 0.92, -3.25, C.pink], [0.1, 0.5, 4.85, C.cream]].forEach((m) => round(0.11, 0.1, 0.2, m[3], m[0], m[1] + 0.001, m[2]));
slab(0.5, 0.36, 0.09, 0.04, C.blue, -1.35, 0.501, 4.85, 0.3); slab(0.46, 0.34, 0.08, 0.04, C.cream, -1.33, 0.592, 4.86, -0.1);
Object.entries(SEATS).forEach(([k, [x, z, a]]) => {
  if (!a) return;
  round(0.36, 0.36, 0.05, C.base, x, 0.013, z); round(0.06, 0.06, 0.35, C.base, x, 0.064, z);
  slab(0.98, 1.12, 0.16, 0.24, C.chair, x - 0.1 * a, 0.42, z, a * H, { seat: k });
  slab(0.98, 0.16, 0.66, 0.08, C.chair, x - 0.64 * a, 0.581, z, a * H, { seat: k });
});

export function openRoom(box, { motion, wipe }) {
  const $ = (s) => box.querySelector(s);
  const room = $(".room"), me = $("[data-me]"), canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  canvas.setAttribute("aria-hidden", "true");
  room.before(canvas);

  /* ---- camera ---- */
  const cam = { az: motion ? 0.75 : 0.13, el: 0.96 }, goal = { az: 0.13, el: 0.96 }, F = 1285 / 2 / Math.tan(13 * PI / 180), T = [0, 0.2, 0.35];
  let eye, ax, ay, fw, fit = 1, down = 0, W = 0, Hh = 0, R = { x: 0, y: 0, w: 1 }, room0 = 1;
  const look = () => {
    const d = 37.5;
    eye = [T[0] + sin(cam.az) * cos(cam.el) * d, T[1] + sin(cam.el) * d, T[2] + cos(cam.az) * cos(cam.el) * d];
    fw = T.map((v, i) => (v - eye[i]) / d);
    ax = [cos(cam.az), 0, -sin(cam.az)];
    ay = [ax[1] * fw[2] - ax[2] * fw[1], ax[2] * fw[0] - ax[0] * fw[2], ax[0] * fw[1] - ax[1] * fw[0]];
  };
  const MID = [(1.2121 * 585 - 126.2) / 2, (1.2121 * 642.5 - 156.2) / 2];
  // world to picture; z comes back as size
  const put = (x, y, z) => {
    const q = [x - eye[0], y - eye[1], z - eye[2]], far = q[0] * fw[0] + q[1] * fw[1] + q[2] * fw[2], s = F / far * 0.60605 * fit * room0;
    return [R.x + MID[0] * room0 + (q[0] * ax[0] + q[1] * ax[1] + q[2] * ax[2]) * s, R.y + MID[1] * room0 + down - (q[0] * ay[0] + q[1] * ay[1] + q[2] * ay[2]) * s, s];
  };
  const size = () => {
    const b = box.getBoundingClientRect(), r = room.getBoundingClientRect(), dpr = min(devicePixelRatio || 1, 2.5);
    W = b.width; Hh = b.height; R = { x: r.left - b.left - box.clientLeft, y: r.top - b.top - box.clientTop, w: r.width }; room0 = r.width / 585;
    canvas.width = W * dpr; canvas.height = Hh * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    dirty = true;
  };

  /* ---- people ---- */
  const cat = (color) => {
    const im = new Image();
    im.onload = () => { dirty = true; wake(); };
    im.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="642" height="816" viewBox="-107 -147 214 272">${document.getElementById("cat").innerHTML.replaceAll("var(--c,#FCCA59)", color)}</svg>`);
    return im;
  };
  const yellow = cat("#FCCA59"), pinkCat = cat("#F9A3CA");
  const people = [...box.querySelectorAll("[data-who]")].map((el) => ({ el, name: el.dataset.who, seat: el.dataset.at, left: +el.dataset.left, hi: el.dataset.hi, art: el.dataset.who === "Chidinma" ? pinkCat : yellow, hop: 0 }));
  const mine = { el: me, art: yellow, seat: null, hop: 0, me: true };
  const all = [...people, mine];
  const tint = Object.fromEntries(Object.keys(SEATS).map((k) => [k, people.some((p) => p.seat === k) ? 1 : 0]));
  const CATW = 80; // picture units, as drawn in the design
  const spotOf = (k) => { const [x, z, a] = SEATS[k]; return put(x + 0.1 * a, a ? 0.58 : 0.5, z + (a ? 0.12 : 0)); };
  const waiting = () => { const wide = Hh < W; return wide ? [W * 0.2865, Hh * 0.836, 0] : [R.x + R.w * 0.838, R.y + 5, 0]; };
  const where = (p) => {
    if (!p.seat) { const w = waiting(); return [w[0], w[1], R.w * 0.1367]; }
    const s = spotOf(p.seat);
    return [s[0], s[1], CATW * s[2] / (F / 37.5 * 0.60605)];
  };

  /* ---- drawing ---- */
  const trace = (pts, y) => { pts.forEach((p, i) => { const q = put(p[0], y, p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); };
  const outline = (pts) => {
    const s = pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list) => { const r = []; for (const p of list) { while (r.length > 1 && (r.at(-1)[0] - r.at(-2)[0]) * (p[1] - r.at(-2)[1]) - (r.at(-1)[1] - r.at(-2)[1]) * (p[0] - r.at(-2)[0]) <= 0) r.pop(); r.push(p); } r.pop(); return r; };
    return [...half(s), ...half([...s].reverse())];
  };
  const drawThing = (t) => {
    if (t.plant) {
      g.strokeStyle = C.leaf; g.lineCap = "round";
      for (let i = 0; i < 7; i += 1) {
        const lean = 0.25 + 0.16 * (i % 3), a = put(-3.5, 0.52, 1.65), b = put(-3.5 + sin(lean) * sin(i * 0.9) * 0.9, 0.52 + cos(lean) * 0.9, 1.65 + sin(lean) * cos(i * 0.9) * 0.9);
        g.lineWidth = a[2] * 0.15; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
      }
      return;
    }
    const color = t.seat ? mix(C.chair, SEATS[t.seat][3], tint[t.seat]) : t.color;
    const pts = [...t.base.map((p) => put(p[0], t.y0, p[1])), ...t.top.map((p) => put(p[0], t.y1, p[1]))].map((p) => [p[0], p[1]]);
    g.fillStyle = shade(color, t.glow ? 0.94 : 0.78);
    g.beginPath(); outline(pts).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill();
    g.fillStyle = color; g.beginPath(); trace(t.top, t.y1); g.fill();
  };
  // which of two things is in front, from the flat gap between them
  const front = (a, b) => {
    let v = 0;
    for (const [lo, hi, e] of [["x0", "x1", eye[0]], ["y0", "y1", eye[1]], ["z0", "z1", eye[2]]]) {
      let s = 0;
      if (a[hi] <= b[lo] + 1e-3) s = e >= b[lo] ? -1 : e <= a[hi] ? 1 : 0;
      else if (b[hi] <= a[lo] + 1e-3) s = e >= a[lo] ? 1 : e <= b[hi] ? -1 : 0;
      if (s && v && s !== v) return 0;
      v = v || s;
    }
    return v;
  };
  const order = (list) => {
    const n = list.length, behind = list.map(() => []), wait = new Array(n).fill(0);
    for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) {
      const f = front(list[i], list[j]);
      if (f > 0) { behind[j].push(i); wait[i] += 1; } else if (f < 0) { behind[i].push(j); wait[j] += 1; }
    }
    const out = [], left = new Set(list.keys());
    while (left.size) {
      let pick = -1;
      for (const i of left) if (!wait[i]) { pick = i; break; }
      if (pick < 0) pick = [...left].sort((a, b) => wait[a] - wait[b])[0];
      left.delete(pick); out.push(list[pick]); behind[pick].forEach((i) => { wait[i] -= 1; });
    }
    return out;
  };
  const drawCat = (p, x, y, w) => {
    if (!p.art.complete || !p.art.naturalWidth) return;
    const up = p.hop ? sin(p.hop * PI) : 0, squash = p.hop && p.hop < 0.12 ? 0.9 : 1, h = w * 272 / 214 * squash;
    g.drawImage(p.art, x - w / 2, y - h * 257 / 272 - up * w * 0.34, w, h);
    p.at = [x - w / 2, y - h * 257 / 272 - up * w * 0.34, w, h];
  };
  const markers = {};
  const paint = () => {
    look();
    fit = 1;
    const xs = things[0].top.map((p) => put(p[0], 0, p[1])[0]), pad = 14, mid = R.x + MID[0] * room0;
    const right = max(...xs) - mid, left = mid - min(...xs), roomLeft = Hh < W ? mid - W * 0.36 : mid - pad;
    fit = min(1, (W - pad - mid) / right, roomLeft / left);
    // leave space above the furthest chair for a head and a name, then shrink if the floor no longer fits
    const wide = Hh < W, floor = wide ? Hh - 14 : Hh - 88;
    for (let i = 0; i < 4; i += 1) {
      down = 0;
      const heads = min(...Object.keys(SEATS).map((k) => { const q = spotOf(k); return q[1] - q[2] * 3.02; }));
      down = max(0, (wide ? 34 : 96) - heads);
      const low = max(...things[0].top.map((p) => put(p[0], 0, p[1])[1]));
      if (low <= floor) break;
      fit *= 1 - min(0.12, (low - floor) / Hh);
    }
    g.clearRect(0, 0, W, Hh);
    things.filter((t) => t.flat).forEach(drawThing);
    // soft shadows on the floor
    g.fillStyle = "rgba(0,0,0,.24)";
    things.forEach((t) => { if (t.flat || t.plant || t.y0 > 1 || t.x1 - t.x0 < 0.3) return; const k = 0.1 + t.y1 * 0.16; g.beginPath(); trace(t.base.map((p) => [min(4.3, p[0] + k), min(6.1, p[1] + k * 0.7)]), 0.014); g.fill(); });
    const seated = all.filter((p) => p.seat && !p.fly).map((p) => { const [x, z, a] = SEATS[p.seat], cx = x + 0.06 * a; return { p, x0: cx - 0.4, x1: cx + 0.4, z0: z - (a ? 0.45 : 0.28), z1: z + 0.45, y0: a ? 0.581 : 0.501, y1: 2.3 }; });
    order([...things.filter((t) => !t.flat), ...seated]).forEach((t) => (t.p ? drawCat(t.p, ...where(t.p)) : drawThing(t)));
    if (!mine.seat && !mine.fly && mine.shown) drawCat(mine, ...where(mine));
    if (mine.fly) {
      const { from, t } = mine.fly, to = where(mine), high = 50 + abs(from[0] - to[0]) * 0.2;
      drawCat(mine, from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - high * 4 * t * (1 - t), from[2] + (to[2] - from[2]) * t);
    }
    all.forEach((p) => { if (p.at) p.el.style.cssText = `width:${p.at[2]}px;height:${p.at[3]}px;transform:translate(${p.at[0] - R.x}px,${p.at[1] - R.y}px)`; });
    Object.entries(markers).forEach(([k, el]) => { const s = spotOf(k); el.style.transform = `translate(${s[0] - R.x}px,${s[1] - R.y}px) translate(-50%,-72%)`; });
  };

  /* ---- only work while something is changing ---- */
  let dirty = true, running = false, last = 0, visible = false;
  const wake = () => { if (!running && visible) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  const frame = (now) => {
    const dt = min(50, now - last) / 1000; last = now;
    let busy = false;
    const ease = motion ? 1 - Math.exp(-dt * (hold ? 22 : 5.5)) : 1;
    for (const k of ["az", "el"]) { const d = goal[k] - cam[k]; if (abs(d) > 0.0008) { cam[k] += d * ease; busy = true; } }
    for (const k in tint) { const to = all.some((p) => p.seat === k && !(p.fly && p.fly.t < 0.8)) ? 1 : 0; if (abs(to - tint[k]) > 0.01) { tint[k] += (to - tint[k]) * (motion ? min(1, dt * 7) : 1); busy = true; } else tint[k] = to; }
    all.forEach((p) => {
      if (p.fly) { p.fly.t = motion ? min(1, p.fly.t + dt / 0.56) : 1; if (p.fly.t === 1) { p.fly = null; p.hop = motion ? 0.001 : 0; p.small = true; } busy = true; }
      if (p.hop) { p.hop += dt / 0.42; if (p.hop >= 1) p.hop = p.again > 0 ? (p.again -= 1, 0.001) : 0; busy = true; }
    });
    if (busy || dirty) { dirty = false; paint(); }
    running = visible && busy;
    if (running) requestAnimationFrame(frame);
  };
  const jump = (p, times = 1) => { if (motion) { p.hop = 0.001; p.again = times - 1; } wake(); };

  /* ---- turning it: drag sideways anywhere. Up and down still scrolls the page on a phone ---- */
  let hold = null, dragged = false;
  const turned = () => wipe($(".turn-d"));
  room.addEventListener("pointerdown", (e) => { if (e.button) return; hold = { x: e.clientX, y: e.clientY, id: e.pointerId, far: 0 }; dragged = false; });
  addEventListener("pointermove", (e) => {
    if (!hold || e.pointerId !== hold.id) return;
    const dx = e.clientX - hold.x, dy = e.clientY - hold.y;
    hold.far += hypot(dx, dy); hold.x = e.clientX; hold.y = e.clientY;
    if (hold.far < 7) return;
    if (!dragged) { dragged = true; box.classList.add("turning"); if (box.classList.contains("in")) turned(); }
    goal.az -= dx * 0.008;
    if (e.pointerType === "mouse") goal.el = max(0.5, min(1.35, goal.el + dy * 0.004));
    wake();
  });
  const drop = (e) => { if (!hold || e.pointerId !== hold.id) return; hold = null; box.classList.remove("turning"); setTimeout(() => { dragged = false; }, 0); wake(); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  room.addEventListener("click", (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
  room.addEventListener("dragstart", (e) => e.preventDefault());

  /* ---- people: tap to see how long they've got, then wave ---- */
  let open = null;
  const close = () => { if (!open) return; open.el.classList.remove("open"); open.el.querySelector("button").setAttribute("aria-expanded", "false"); open = null; };
  const hello = (p, line) => {
    const b = p.el.querySelector("q");
    b.textContent = line; p.el.classList.add("says"); jump(p, 2);
    clearTimeout(p.quiet); p.quiet = setTimeout(() => p.el.classList.remove("says"), 2600);
  };
  people.forEach((p) => {
    const [tap, wave] = p.el.querySelectorAll("button");
    tap.addEventListener("click", () => { const was = open === p; close(); if (was) return; open = p; p.el.classList.add("open"); tap.setAttribute("aria-expanded", "true"); });
    wave.addEventListener("click", () => { close(); if (mine.seat || mine.shown) jump(mine); setTimeout(() => hello(p, p.hi), motion ? 420 : 0); });
  });
  document.addEventListener("click", (e) => { if (open && !open.el.contains(e.target)) close(); });
  box.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  /* ---- sitting down ---- */
  const free = () => Object.entries(markers).forEach(([k, el]) => { el.hidden = all.some((p) => p.seat === k); });
  let ends = 0;
  const clock = () => { const s = max(0, Math.round((ends - Date.now()) / 1000)); me.querySelector("small").textContent = ` ${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`; };
  Object.keys(SEATS).forEach((k) => {
    const el = document.createElement("button");
    el.type = "button"; el.className = "seat"; el.setAttribute("aria-label", `Sit ${label(k)}`); el.innerHTML = "<i></i>";
    el.addEventListener("click", () => {
      const from = where(mine);
      mine.shown = true; mine.seat = k; mine.hop = 0; mine.fly = { from, t: 0 };
      goal.az = SEATS[k][4]; goal.el = 0.96;
      close(); free(); wake();
      if (box.classList.contains("in")) return;
      box.classList.add("in");
      wipe($(".tap-d"));
      ends = Date.now() + 25 * 60000; clock(); setInterval(clock, 1000);
      $("[data-space-a]").textContent = "You’re in.";
      $("[data-space-b]").textContent = "Three people beside you.";
      $("[data-stay]").hidden = false;
      setTimeout(() => hello(people.find((p) => p.name === "Chidinma"), "Hey, you came!"), motion ? 750 : 0);
      setTimeout(() => $(".turn-d").classList.add("on"), motion ? 1900 : 0);
    });
    markers[k] = el; room.append(el);
  });
  free();
  me.addEventListener("click", () => jump(mine));

  /* ---- start ---- */
  new ResizeObserver(() => { size(); wake(); if (!running && visible) paint(); }).observe(box);
  size(); look(); paint();
  box.classList.add("turns");
  let met = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { dirty = true; wake(); } }).observe(box);
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting || met) return;
    met = true; o.disconnect();
    setTimeout(() => { if (!mine.seat) { mine.shown = true; dirty = true; me.classList.add("here"); jump(mine); } }, motion ? 500 : 0);
  }, { threshold: 0.3 }).observe(room);
  box.room = { cam, goal, seat: (k) => markers[k] };
}
