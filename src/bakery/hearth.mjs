import { fireColors, fireLevel } from "./fire.mjs";
import { renderProp, studioScreen } from "./scene.mjs";
import { loadCodexPet, INK, codexAt } from "./WalkInCounter.tsx";

/* Onlinesourdough Resources · Hearth Studio hero (Fable variation of Round 22)

   A warm bakery room painted as a film frame, then printed through a fine ordered dither:
   1. Paint: every surface and prop is painted without outlines as smooth local colour with form
      shading (plaster wall, tall arched windows, brick oven with a live hearth, oak shelves with
      jars, books, baskets and herbs, oak counter with the starter jar, bread, flour, coffee, notebooks and blueprint).
   2. Light: one lighting pass adds what makes it glow: slanting sunbeams from the windows, bloom
      around everything that emits light, soft cast shadows, a warm vignette (day); moonlight, lamp
      pools and firelight (evening).
   3. Print: the lit picture is reduced to a small warm palette with a 4x4 ordered dither, one painted
      pixel per two CSS pixels, so gradients turn into a delicate pixel grain.

   The heading, introduction and two actions are laid out by CSS on the open wall, above a single window on phones.
   The painter reads where they sit: the windows stand clear of them, one short pendant hangs high at
   the top centre above the headline, and the light behind the words is kept calm so the text always
   has strong contrast (dark ink on sunlit plaster by day, warm cream on dusk plaster in the evening).
   Zero external requests; instant light/dark switching; fire, steam, starter, dust and stars are live. */

const C = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function hash(x, y, s = 0) {
  let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, s, oct = 3) {
  let f = 0, amp = 0.5, tot = 0;
  for (let o = 0; o < oct; o++) { f += vnoise(x, y, s + o * 17) * amp; tot += amp; x *= 2.03; y *= 2.03; amp *= 0.5; }
  return f / tot;
}

/* Form shading: above 1 lifts towards warm white, below 1 sinks towards warm umber (never grey). */
const DEEP = [34, 16, 10], WARM = [255, 246, 226];
function sh(c, k) {
  if (k >= 1) { const t = Math.min(1, (k - 1) * 1.6); return [c[0] + (WARM[0] - c[0]) * t, c[1] + (WARM[1] - c[1]) * t, c[2] + (WARM[2] - c[2]) * t]; }
  const t = Math.min(1, (1 - k) * 1.15);
  return [c[0] + (DEEP[0] - c[0]) * t, c[1] + (DEEP[1] - c[1]) * t, c[2] + (DEEP[2] - c[2]) * t];
}

/* Local colours, taken from the onlinesourdough.com scene palette */
const K = {
  plaster: C("#f3e2ca"), wains: C("#ead5b8"), rail: C("#f3e4cc"), railHi: C("#fdf4e4"), railLo: C("#c6a882"),
  oak: C("#a8683a"), oakTop: C("#c98d57"), oakEdge: C("#b9783f"), oakCab: C("#8a4f2a"),
  brickD: C("#8a4326"), brick: C("#a85633"), brickL: C("#bf6b42"), brickH: C("#d08355"), mortar: C("#cfa680"), soot: C("#2a1710"),
  stone: C("#e6d3b4"),
  crust: C("#b9703a"), crustLight: C("#d49556"), crumb: C("#f4e2bc"), crumbHole: C("#cfa876"), flourDust: C("#f8ecd6"),
  terra: C("#b9623a"), leafD: C("#3f4e27"), leaf: C("#667a3d"), leafL: C("#98a657"),
  linen: C("#efe0c6"), rattan: C("#d9b98a"), blue: C("#6f9cc4"), blueD: C("#3f6690"), blueL: C("#c7dbe9"),
  glass: C("#e9decb"), starter: C("#f3e0b6"), cloth: C("#f6ebd6"),
  brass: C("#c99848"), brassHi: C("#f6e2a6"), brassLo: C("#7d5524"),
  iron: C("#2e2622"), enamel: C("#3b2a20"), slate: C("#2a2320"), chalk: C("#75675b"),
  leather: C("#b8602a"), paper: C("#fbf1de"), paperSh: C("#ecdcc0"), tan: C("#c8aa84"), ink: C("#2a1810"), steel: C("#cfcbc2"),
  fireCore: C("#fff4d2"), fire: C("#f8c676"), ember: C("#f0a25a"), orange: C("#e4843c"),
};
const DAY = {
  top: C("#d6dfd2"), mid: C("#fbe8bd"), low: C("#f7c684"), sun: C("#fff8e0"), cloudHi: C("#fff5dc"), cloudLo: C("#efbf94"),
  hillFar: C("#d3a877"), hillFarLo: C("#bf8f60"), hillNear: C("#8c6a3e"), hillNearLo: C("#6a4c2c"),
};
const NIGHT = {
  top: C("#0e1520"), mid: C("#19263a"), low: C("#2a3c56"), cloud: C("#3f5876"), moon: C("#fdf3d8"), moonGlow: C("#5a7ba0"),
  star: C("#e6ecea"), starDim: C("#7fa3c4"), hillFar: C("#111a27"), hillNear: C("#090d14"), lit: C("#f0a25a"),
};

const WALL = 0, MOUNT = 1, TOP = 2, FRONT = 3, PROP = 4, FRAME = 5;

/* ── picture buffers: local colour, depth layer and how strongly a pixel emits light ── */
function makeScene(W, H) {
  const n = W * H, alb = new Float32Array(n * 3), lay = new Uint8Array(n), emi = new Float32Array(n);
  const g = { W, H, alb, lay, emi, L: WALL, E: 0 };
  g.px = (x, y, c, a = 1) => {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
    const p = y * W + x, i = p * 3;
    if (a >= 1) { alb[i] = c[0]; alb[i + 1] = c[1]; alb[i + 2] = c[2]; lay[p] = g.L; emi[p] = g.E; return; }
    alb[i] += (c[0] - alb[i]) * a; alb[i + 1] += (c[1] - alb[i + 1]) * a; alb[i + 2] += (c[2] - alb[i + 2]) * a;
    if (a > 0.6) { lay[p] = g.L; emi[p] = g.E; }
  };
  /* tint keeps the layer: used for stains, dust and painted contact shade */
  g.tint = (x, y, c, a) => {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = (y * W + x) * 3;
    alb[i] += (c[0] - alb[i]) * a; alb[i + 1] += (c[1] - alb[i + 1]) * a; alb[i + 2] += (c[2] - alb[i + 2]) * a;
  };
  g.rect = (x, y, w, h, c, a = 1) => {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g.px(x + i, y + j, c, a);
  };
  g.shade = (x, y, w, h, a) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g.tint(x + i, y + j, DEEP, a); };
  /* horizontal cylinder: lit from the upper left, turning away on the right */
  g.cyl = (x, y, w, h, c, amt = 0.3, kf = null) => {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = w > 1 ? ((i + 0.5) / w) * 2 - 1 : 0;
      let k = 1 - u * amt - u * u * amt * 0.45 + amt * 0.12;
      if (kf) k *= kf(i, j, u);
      g.px(x + i, y + j, sh(c, k));
    }
  };
  g.ell = (cx, cy, rx, ry, fn) => {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const nx = (x - cx) / rx, ny = (y - cy) / ry, r2 = nx * nx + ny * ny;
      if (r2 > 1.02) continue;
      const c = fn(nx, ny, x, y, r2);
      if (c) g.px(x, y, c);
    }
  };
  g.ball = (cx, cy, rx, ry, c, amt = 0.4) => g.ell(cx, cy, rx, ry, (nx, ny, x, y, r2) => sh(c, 1 + (-nx * 0.5 - ny * 0.78) * amt - r2 * r2 * amt * 0.4));
  g.line = (x0, y0, x1, y1, c, a = 1) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
    for (let i = 0; i <= steps; i++) g.px(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, c, a);
  };
  return g;
}

/* ── room ── */
function paintWall(g, P) {
  const { W } = g, { cy, railY } = P;
  g.L = WALL; g.E = 0;
  for (let y = 0; y < cy; y++) for (let x = 0; x < W; x++) {
    const m = 1 + (fbm(x / 54, y / 36, 3) - 0.5) * 0.12 + (fbm(x / 8, y / 6, 9, 2) - 0.5) * 0.035;
    let c;
    if (y < railY - 2) c = sh(K.plaster, m);
    else if (y < railY + 2) c = y === railY - 2 ? K.railHi : y === railY + 1 ? K.railLo : sh(K.rail, m);
    else {
      const gx = x % 11;
      c = sh(K.wains, m * (gx === 0 ? 0.87 : gx === 1 ? 1.05 : 1) * (y === railY + 2 ? 0.9 : 1));
    }
    g.px(x, y, c);
  }
}

const sky = { e: 1 };
function skyDay(x, y, w) {
  const v = (y - w.top) / (w.bot - w.top);
  let c = v < 0.46 ? mix(DAY.top, DAY.mid, v / 0.46) : mix(DAY.mid, DAY.low, (v - 0.46) / 0.54);
  const n = fbm(x / 36 + 3, y / 11, 41, 3);
  const cl = smooth(0.5, 0.68, n) * (1 - smooth(0.6, 0.86, v));
  if (cl > 0) c = mix(c, mix(DAY.cloudLo, DAY.cloudHi, smooth(0.42, 0.62, fbm(x / 36 + 3.12, (y + 3) / 11, 41, 3))), cl * 0.9);
  const sd = Math.hypot(x - (w.cx - w.hw * 1.2), y - (w.top + w.hw * 0.7));
  c = mix(c, DAY.sun, 0.62 * Math.exp(-((sd / (w.hw * 1.5)) ** 2)));
  const hb = w.bot - 4;
  const far = hb - 15 - fbm(x / 27, 1, 51, 2) * 16;
  if (y > far) c = mix(DAY.hillFar, DAY.hillFarLo, clamp((y - far) / 22, 0, 1));
  const near = hb - 6 - fbm(x / 12, 2, 53, 2) * 9 - vnoise(x / 2.6, 7, 57) * 3.5;
  if (y > near) c = mix(DAY.hillNear, DAY.hillNearLo, clamp((y - near) / 12, 0, 1));
  sky.e = 1;
  return c;
}
function skyNight(x, y, w, P) {
  const v = (y - w.top) / (w.bot - w.top);
  let c = v < 0.6 ? mix(NIGHT.top, NIGHT.mid, v / 0.6) : mix(NIGHT.mid, NIGHT.low, (v - 0.6) / 0.4);
  const cl = smooth(0.56, 0.76, fbm(x / 30 + 9, y / 9, 43, 3)) * 0.42;
  c = mix(c, NIGHT.cloud, cl);
  sky.e = 0.42;
  if (w.moon) {
    const mx = w.cx - w.hw * 0.36, my = w.top + w.hw * 1.02;
    const d1 = Math.hypot(x - mx, y - my), d2 = Math.hypot(x - (mx + 2.7), y - (my - 1.7));
    c = mix(c, NIGHT.moonGlow, 0.55 * Math.exp(-((d1 / 14) ** 2)));
    if (d1 < 5.5 && d2 > 4.5) { sky.e = 1.5; return NIGHT.moon; }
  }
  const hb = w.bot - 4;
  const far = hb - 13 - fbm(x / 25, 1, 51, 2) * 14;
  const near = hb - 5 - fbm(x / 11, 2, 53, 2) * 8 - vnoise(x / 2.6, 7, 57) * 3;
  if (y > near) {
    if (!w.moon && x === w.cx + Math.round(w.hw * 0.42) && y === Math.round(near) + 4) { sky.e = 1.2; return NIGHT.lit; }
    return NIGHT.hillNear;
  }
  if (y > far) return NIGHT.hillFar;
  if (cl < 0.1 && hash(x, y, 77) > 0.9958) {
    sky.e = 1.1; P.stars.push(x, y);
    return hash(x, y, 78) > 0.62 ? NIGHT.star : NIGHT.starDim;
  }
  return c;
}

function paintWindow(g, w, dark, P) {
  const { cx, top, hw, bot } = w, R = hw, sy = top + R, FT = 4, span = bot - sy;
  const bars = [sy, sy + Math.round(span * 0.36), sy + Math.round(span * 0.7)];
  for (let y = top - 2; y <= bot; y++) for (let x = cx - hw - 2; x <= cx + hw + 2; x++) {
    const d = y >= sy ? Math.min(hw - Math.abs(x - cx), bot - y) : R - Math.hypot(x - cx, y - sy);
    if (d < -2.2) continue;
    if (d < 0) { g.tint(x, y, DEEP, 0.1 + (d + 2.2) * 0.05); continue; } // the reveal where the plaster turns in
    g.L = FRAME;
    if (d < FT) {
      g.E = 0;
      const k = (d < 1 ? 0.74 : d < 3 ? 1.06 : 0.64) * (1 + (fbm(x / 2.6, y / 13, 31, 2) - 0.5) * 0.18);
      g.px(x, y, sh(K.oak, k));
      continue;
    }
    if (x === cx || x === cx - 1 || bars.includes(y) || bars.includes(y - 1)) { g.E = 0; g.px(x, y, sh(K.oak, dark ? 0.86 : 0.6)); continue; }
    const c = dark ? skyNight(x, y, w, P) : skyDay(x, y, w);
    g.E = sky.e; g.px(x, y, c);
  }
  g.E = 0; g.L = FRAME;
  const sx = cx - hw - 4, sw = hw * 2 + 9;
  for (let j = 0; j < 5; j++) for (let i = 0; i < sw; i++) {
    const k = (j === 0 ? 1.3 : j < 3 ? 1.08 : j === 3 ? 0.9 : 0.66) * (1 + (fbm((sx + i) / 18, j / 1.5, 33, 2) - 0.5) * 0.16);
    g.px(sx + i, bot + 1 + j, sh(K.oak, k));
  }
  for (let j = 0; j < 5; j++) g.shade(sx + 2, bot + 6 + j, sw - 2, 1, 0.2 - j * 0.04);
}

/* ── loaves, jars and baskets (shared by the shelves and the counter) ── */
function loaf(g, cx, base, rx, h, o = {}) {
  const rb = h * 0.3, rt = h - rb, cyc = base - rb, col = o.col || K.crust;
  for (let y = Math.floor(base - h); y <= base; y++) for (let x = cx - rx; x <= cx + rx; x++) {
    const nx = (x - cx) / rx, ny = y <= cyc ? (y - cyc) / rt : (y - cyc) / rb, r2 = nx * nx + ny * ny;
    if (r2 > 1) continue;
    let k = 1 + (-nx * 0.5 - ny * 0.8) * 0.44 - r2 * r2 * 0.22 + (fbm(x / 3, y / 3, o.seed || 5, 2) - 0.5) * 0.16;
    let c = sh(col, k);
    if (o.flour && ny < 0.1 && fbm(x / 2.3, y / 2.3, 61 + (o.seed || 0), 2) > 0.55 - ny * -0.12) c = mix(c, K.flourDust, 0.42 + (-ny) * 0.25);
    g.px(x, y, c);
  }
  for (const sx of o.scores || []) for (let i = 0; i < h * 0.42; i++) {
    const px = cx + sx + Math.round(i * 0.55), py = Math.round(base - h * 0.86 + i);
    g.px(px, py, K.flourDust, 0.9); g.px(px + 1, py, sh(col, 0.62), 0.8); g.px(px - 1, py, sh(col, 1.28), 0.7);
  }
  if (o.seeds) for (let s = 0; s < o.seeds; s++) {
    const a = hash(s, 1, 67) * Math.PI, rr = Math.sqrt(hash(s, 2, 67)) * 0.8;
    g.px(cx + Math.cos(a) * rr * rx, base - rb - Math.sin(a) * rr * rt, K.flourDust, 0.85);
  }
}
function stoneJar(g, x, base, w = 13, h = 16) {
  g.cyl(x, base - h + 1, w, h, K.linen, 0.3, (i, j) => (j > h - 6 ? 0.8 : 1));
  g.cyl(x - 1, base - h - 2, w + 2, 3, K.oak, 0.28, (i, j) => (j === 0 ? 1.22 : 1));
}
function bannetons(g, cx, base) {
  for (let n = 0; n < 2; n++) {
    const by = base - n * 8;
    for (let j = 0; j < 8; j++) {
      const hw = 12 - Math.round(j * 0.35), y = by - 7 + j;
      for (let x = cx - hw; x <= cx + hw; x++) {
        const u = (x - cx) / hw;
        g.px(x, y, sh(K.rattan, (1 - u * 0.3 - u * u * 0.18) * (j === 0 ? 1.2 : j % 2 ? 0.9 : 1.04)));
      }
    }
  }
}
/* shelf things: upright linen and leather books, a corked glass bottle */
function shelfBooks(g, x, base) {
  let bx = x;
  for (const [w, h, col] of [[5, 17, K.linen], [4, 15, K.blue], [5, 18, K.leather], [4, 14, K.oak]]) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const k = (i === 0 ? 1.22 : i === w - 1 ? 0.7 : 1) * (j === 0 ? 1.16 : 1) * (j === 3 || j === h - 4 ? 0.78 : 1);
      g.px(bx + i, base - h + 1 + j, sh(col, k));
    }
    bx += w;
  }
}
function bottle(g, cx, base) {
  const glint = (i, j, u) => (u > -0.66 && u < -0.3 ? 1.55 : 1);
  g.cyl(cx - 4, base - 11, 9, 12, K.leaf, 0.44, (i, j, u) => glint(i, j, u) * (j === 11 ? 0.74 : 1));
  g.cyl(cx - 3, base - 13, 7, 2, K.leaf, 0.42, glint);
  g.cyl(cx - 1, base - 19, 3, 6, K.leaf, 0.3);
  g.rect(cx - 1, base - 21, 3, 2, K.rattan); g.px(cx + 1, base - 21, sh(K.rattan, 0.74)); g.px(cx + 1, base - 20, sh(K.rattan, 0.74));
  g.cyl(cx - 4, base - 7, 9, 4, K.paper, 0.26);
  g.rect(cx - 2, base - 6, 4, 1, K.tan);
}
function wheat(g, cx, top) {
  for (const dx of [-5, -3, -1, 1, 3, 5]) {
    g.line(cx + dx * 0.4, top + 12, cx + dx * 1.2, top, sh(K.crust, 0.86));
    g.line(cx + dx * 0.4, top + 14, cx + dx * 1.6, top + 36 + Math.abs(dx), K.crustLight);
    for (let k = 0; k < 5; k++) {
      const gx = Math.round(cx + dx * (0.9 + k * 0.14)), gy = top + 22 + k * 3;
      g.px(gx, gy, sh(K.crustLight, 1.2)); g.px(gx + 1, gy, K.crustLight); g.px(gx, gy + 1, K.crustLight); g.px(gx + 1, gy + 1, sh(K.crust, 0.9));
    }
  }
  g.rect(cx - 3, top + 12, 7, 2, K.leather);
}

function paintShelf(g, x0, x1, y) {
  g.L = MOUNT; g.E = 0;
  for (const bx of [x0 + 5, x1 - 8]) for (let j = 0; j < 8; j++) g.rect(bx, y + 4 + j, Math.max(1, 4 - (j >> 1)), 1, sh(K.oak, 0.6));
  for (let j = 0; j < 4; j++) for (let x = x0; x <= x1; x++) {
    g.px(x, y + j, sh(K.oak, (j === 0 ? 1.3 : j === 3 ? 0.62 : 1) * (1 + (fbm(x / 20, (y + j) / 1.4, 35, 2) - 0.5) * 0.18)));
  }
}

const LAMP_WALL = [0.44, 0.8, 1, 0.8, 1, 0.7], LAMP_POOL = [0.5, 0.9, 1, 0.9, 1, 0.8];
function paintPendant(g, x, y, P, dark) {
  g.L = MOUNT; g.E = 0;
  // On compact layouts the room starts below the actions, not behind the copy.
  const ceiling = P.compact ? P.wins[0].top : 0;
  if (P.compact) g.rect(x - 3, ceiling, 7, 2, K.brassLo);
  g.rect(x, ceiling, 1, y - 3 - ceiling, K.ink);
  g.cyl(x - 2, y - 3, 5, 3, K.brass, 0.34);
  const narrow = P.compact && g.W < 190;
  const widths = narrow ? [6, 8, 12, 14, 16, 18, 20, 22, 23, 24, 24] : [8, 12, 16, 20, 23, 26, 28, 30, 32, 33, 34];
  widths.forEach((w, j) => g.cyl(x - (w >> 1), y + j, w, 1, K.enamel, 0.5, (i, jj, u) => (u < -0.35 && u > -0.7 ? 1.5 : 1)));
  const rim = widths[widths.length - 1];
  g.rect(x - rim / 2, y + 11, rim, 1, K.brassLo);
  g.E = 1.5;
  g.rect(x - 12, y + 12, 24, 1, K.ember); g.rect(x - 9, y + 13, 18, 1, K.fire); g.rect(x - 6, y + 14, 12, 1, K.fireCore);
  g.E = 0;
  // light: a compact warm halo around the shade, a faint wide wash, and the pool landing on the counter below
  P.lamps.push({ x, y: y + 14, R: clamp(g.W * 0.1, 56, 72), I: dark ? 0.82 : 0.2, up: 0.2, lg: LAMP_WALL });
  P.lamps.push({ x, y: y + 14, R: clamp(g.W * 0.34, 150, 250), I: dark ? (P.compact ? 0.22 : 0.1) : 0.05, up: 0.3 });
  P.lamps.push({ x, y: P.cy + 5, R: clamp(g.W * 0.25, 110, 190), I: dark ? 0.5 : 0.07, up: 1, squash: 0.44, lg: LAMP_POOL });
}

/* ── the brick oven: body, corbelled shoulders, flue, voussoir arch, soot, stone hearth, thermometer ── */
function brickAt(x, y, seed) {
  const bh = 6, bw = 13, row = Math.floor(y / bh), ir = ((y % bh) + bh) % bh;
  const sx = x + (row & 1) * 6, col = Math.floor(sx / bw), ic = ((sx % bw) + bw) % bw;
  if (ir === bh - 1 || ic === bw - 1) return sh(K.mortar, 0.9 + hash(x >> 1, y >> 1, seed) * 0.12);
  const pick = hash(col, row, seed + 1);
  const c = pick < 0.2 ? K.brickD : pick < 0.56 ? K.brick : pick < 0.86 ? K.brickL : K.brickH;
  return sh(c, 1 + (fbm(x / 5, y / 4, seed + 2, 2) - 0.5) * 0.22 + (ir === 0 ? 0.07 : ir === bh - 2 ? -0.08 : 0));
}
function mouthInset(o, y) {
  if (y < o.my || y > o.mbot) return -1;
  const R = o.mw / 2, j = y - o.my;
  if (j >= R) return 0;
  const dy = R - j - 0.5;
  return Math.round(R - Math.sqrt(Math.max(0, R * R - dy * dy)));
}
function paintOven(g, o, P) {
  const { x0, x1, mcx, mw, my, mbot, bodyTop, shTop, chw } = o, R = mw / 2, msy = my + R, ocx = (x0 + x1) / 2, hb = (x1 - x0) / 2;
  g.L = MOUNT; g.E = 0;
  const half = (y) => {
    if (y >= bodyTop) return hb;
    if (y >= shTop) {
      const steps = 4, s = Math.floor(((y - shTop) / (bodyTop - shTop)) * steps);
      return chw + ((hb - chw) * (s + 1)) / (steps + 1);
    }
    // On phones the brickwork stops below the controls, with a projecting cap.
    if (o.stackTop && y < o.stackTop + 4) return chw + 2;
    return chw;
  };
  const yTop = o.stackTop;
  for (let y = yTop; y < P.cy; y++) {
    const h = half(y);
    const xa = Math.round(ocx - h), xb = Math.round(ocx + h), hUp = half(y - 1);
    for (let x = xa; x <= xb; x++) {
      let c = brickAt(x, y, 21);
      if (y >= bodyTop && y < bodyTop + 6) { // soldier course capping the body
        const ic = (((x - xa) % 6) + 6) % 6;
        c = ic === 5 || y === bodyTop + 5 ? sh(K.mortar, 0.94) : sh(hash(Math.floor((x - xa) / 6), 3, 23) > 0.5 ? K.brickL : K.brickH, 1.04 + (y === bodyTop ? 0.1 : 0));
      }
      if (x - xa < 2) c = sh(c, 1.16 - (x - xa) * 0.06);           // edge that faces the window light
      else if (xb - x < 3) c = sh(c, 0.7 + (xb - x) * 0.08);       // edge that turns away
      if (hUp >= 0 && hUp < h - 0.6 && Math.abs(x - ocx) > hUp) c = sh(c, 1.14); // top of each corbel step
      // soot that has crept up from the mouth over the years
      const sootX = 1 - ((x - mcx) / (mw * 0.66)) ** 2;
      if (y < my + 4 && sootX > 0) c = mix(c, K.soot, Math.exp(-(my + 4 - y) / 20) * sootX * 0.62);
      g.px(x, y, c);
    }
  }
  // voussoir ring and the dark mouth
  for (let y = my - 7; y <= mbot; y++) for (let x = mcx - R - 7; x <= mcx + R + 7; x++) {
    const d = y >= msy ? Math.abs(x - mcx + 0.5) - R : Math.hypot(x - mcx + 0.5, y - msy) - R;
    if (d > 6.2) continue;
    if (d > 0) {
      let m;
      if (y >= msy) m = (((y - msy) % 6) + 6) % 6 === 5;
      else { const a = (Math.atan2(msy - y, x - mcx + 0.5) / Math.PI) * 11; m = a - Math.floor(a) < 0.14; }
      const key = y < msy && Math.abs(x - mcx + 0.5) < 3.2;
      let c = m ? sh(K.mortar, 0.9) : sh(key ? K.stone : K.brickH, (1.06 - d * 0.03) * (1 + (fbm(x / 4, y / 4, 25, 2) - 0.5) * 0.18));
      if (d < 1) c = sh(c, 0.72);
      const sootX = 1 - ((x - mcx) / (mw * 0.7)) ** 2;
      if (y < msy && sootX > 0) c = mix(c, K.soot, 0.3 * sootX);
      g.px(x, y, c);
    } else g.px(x, y, C(fireColors[0]));
  }
  // stone hearth slab
  const lx = Math.round(mcx - R - 9), lw = mw + 18;
  for (let j = 0; j < 6; j++) for (let i = 0; i < lw; i++) {
    const k = (j === 0 ? 1.22 : j < 3 ? 1.04 : j < 5 ? 0.84 : 0.6) * (1 + (fbm((lx + i) / 6, j / 2, 27, 2) - 0.5) * 0.12);
    g.px(lx + i, mbot + 1 + j, sh(K.stone, k));
  }
  g.shade(lx + 2, mbot + 7, lw - 2, 1, 0.3); g.shade(lx + 3, mbot + 8, lw - 4, 1, 0.16);
  // brass oven thermometer above the arch
  const ty = my - 15;
  if (ty - 6 > bodyTop + 4) {
    g.ball(mcx, ty, 5.4, 5.4, K.brass, 0.5);
    g.ell(mcx, ty, 3.9, 3.9, () => K.paper);
    g.line(mcx, ty, mcx + 2, ty - 2, K.orange); g.px(mcx, ty, K.ink);
  }
  P.fire = { x: mcx, y: mbot - Math.round((mbot - my) * 0.3), o };
}

/* ── oak counter ── */
function paintCounter(g, P) {
  const { W, H } = g, { cy } = P, mid = Math.round(W / 2);
  g.E = 0;
  for (let y = cy; y < H; y++) for (let x = 0; x < W; x++) {
    const j = y - cy;
    let c;
    if (j < 15) {
      g.L = TOP;
      let k = 0.97 + (fbm(x / 46, y / 1.7, 91, 3) - 0.5) * 0.36 + (j === 0 ? 0.2 : j === 1 ? 0.08 : 0) - j * 0.008;
      if ((x + (j >> 1) + 40) % 137 === 0) k -= 0.16;
      c = sh(K.oakTop, k);
    } else if (j < 22) {
      g.L = FRONT;
      const t = (j - 15) / 6;
      c = sh(K.oakEdge, (t < 0.2 ? 1.26 : 1.06 - t * 0.5) * (1 + (fbm(x / 40, y / 2, 93, 2) - 0.5) * 0.14));
    } else if (j < 25) { g.L = FRONT; c = sh(K.oakCab, 0.42 + (j - 22) * 0.12); }
    else {
      g.L = FRONT;
      const m = (((x - mid + 59) % 118) + 118) % 118;
      let k = (1 + (fbm(x / 2.4, y / 38, 95, 2) - 0.5) * 0.15) * (1 - ((j - 25) / Math.max(1, H - cy - 25)) * 0.3);
      if (m >= 6 && j >= 30) { k *= 0.9; if (m === 6 || j === 30) k *= 0.74; if (m === 117) k *= 1.16; }
      else if (m < 6 && m > 0) k *= 1.04;
      if (m === 0) k *= 0.8;
      c = sh(K.oakCab, k);
    }
    g.px(x, y, c);
  }
}

/* ── counter props, all without outlines: form comes from light, not from ink ──
   Each prop is drawn in its own design units (origin at the middle of its base, y going up as negative)
   and rasterised at the scale the layout asks for, so silhouettes stay smooth at any size. */
function local(g, ox, oy, s) {
  const X = (x) => Math.round(ox + x * s), Y = (y) => Math.round(oy + y * s);
  return {
    s, X, Y,
    box(x, y, w, h, col, kf) {
      const x0 = X(x), x1 = Math.max(x0 + 1, X(x + w)), y0 = Y(y), y1 = Math.max(y0 + 1, Y(y + h));
      for (let py = y0; py < y1; py++) for (let px = x0; px < x1; px++) {
        const k = kf ? kf((px - x0 + 0.5) / (x1 - x0), (py - y0 + 0.5) / (y1 - y0), px, py) : 1;
        g.px(px, py, typeof k === "number" ? (k === 1 ? col : sh(col, k)) : k);
      }
    },
    span(y, h, Ls, Rs, col, kf) {
      const y0 = Y(y), y1 = Math.max(y0 + 1, Y(y + h)), n = Ls.length;
      for (let py = y0; py < y1; py++) {
        const t = (py - y0 + 0.5) / (y1 - y0), f = t * (n - 1), i = Math.min(n - 2, Math.floor(f)), fr = f - i;
        const xl = Math.round(ox + (Ls[i] + (Ls[i + 1] - Ls[i]) * fr) * s), xr = Math.round(ox + (Rs[i] + (Rs[i + 1] - Rs[i]) * fr) * s);
        for (let px = xl; px < xr; px++) {
          const k = kf ? kf((px - xl + 0.5) / (xr - xl), t, px, py) : 1;
          g.px(px, py, typeof k === "number" ? sh(col, k) : k);
        }
      }
    },
    sym(y, h, hw, col, kf) { this.span(y, h, hw.map((v) => -v), hw, col, kf); },
    ball(cx, cy, rx, ry, col, amt) { g.ball(ox + cx * s, oy + cy * s, rx * s, ry * s, col, amt); },
    ell(cx, cy, rx, ry, fn) { g.ell(ox + cx * s, oy + cy * s, rx * s, ry * s, fn); },
  };
}
/* a turned form lit from the upper left: bright shoulder, core shadow, a little bounce on the far edge */
const round = (amt, spec = 0) => (u) => {
  const w = u * 2 - 1;
  return 1 - w * amt - w * w * amt * 0.55 + amt * 0.16 + (w > 0.78 ? (w - 0.78) * amt * 0.9 : 0) + (spec && w > -0.66 && w < -0.36 ? spec : 0);
};

/* Stamps a canonical 2× prop from final/page/scene.mjs directly into the Resources studio buffer,
   preserving exact silhouette, palette & details while receiving Resources' full lighting & 4×4 dither. */
function stampCanonical(g, name, cx, pb, s, layer = PROP) {
  const sp = renderProp(name);
  if (!sp) return null;
  g.L = layer;
  const dw = Math.max(1, Math.round(sp.w * s));
  const dh = Math.max(1, Math.round(sp.h * s));
  const ox = Math.round(cx - sp.ax * s);
  const oy = Math.round(pb - sp.ay * s);
  const d = sp.data;
  for (let j = 0; j < dh; j++) {
    const sy = Math.min(sp.h - 1, Math.floor((j + 0.5) / s));
    for (let i = 0; i < dw; i++) {
      const sx = Math.min(sp.w - 1, Math.floor((i + 0.5) / s));
      const o = (sy * sp.w + sx) * 4;
      const a = d[o + 3] / 255;
      if (a <= 0.05) continue;
      g.px(ox + i, oy + j, [d[o], d[o + 1], d[o + 2]], a);
    }
  }
  return { x0: ox, y0: oy, x1: ox + dw, y1: oy + dh };
}

function plant(g, cx, pb, s, layer = PROP) {
  stampCanonical(g, "plant", cx, pb, s * 1.0, layer);
}
function flourSack(g, cx, pb, s) {
  stampCanonical(g, "flourSack", cx, pb, s * 1.12);
}
function starterJar(g, cx, pb, s, P) {
  const r = stampCanonical(g, "starterJar", cx, pb, s * 1.04);
  if (r) {
    const sc = s * 1.04;
    P.jar = {
      x: Math.round(r.x0 + 8 * sc),
      x1: Math.round(r.x0 + 28 * sc),
      y0: Math.round(r.y0 + 24 * sc),
      y1: Math.round(r.y0 + 40 * sc),
    };
  }
}
function breadPlate(g, cx, pb, s) {
  stampCanonical(g, "breadPlate", cx, pb + 1, s * 1.0);
}
function mug(g, cx, pb, s, P) {
  const r = stampCanonical(g, "mug", cx, pb, s * 1.08);
  if (r) P.mug = { x: Math.round(cx), y: Math.round(r.y0 + 2) };
}
function bell(g, cx, pb, s) {
  stampCanonical(g, "bell", cx, pb, s * 1.05);
}
function openNotebook(g, cx, pb, s) {
  stampCanonical(g, "notebook", cx, pb + 2, s * 0.72);
}
function scraper(g, cx, pb, s) {
  g.L = PROP;
  const lo = local(g, cx, pb, s);
  lo.box(-9.5, -8, 19, 3.4, K.oak, (u, v) => (v < 0.3 ? 1.34 : v > 0.8 ? 0.8 : 1.04));
  lo.box(-9.5, -4.6, 19, 5, K.steel, (u, v) => 1.2 - v * 0.34 - (u > 0.92 ? 0.1 : 0));
}
function notebooks(g, cx, pb, s) {
  stampCanonical(g, "notebooks", cx, pb, s * 1.05);
}
function rolledPlan(g, cx, pb, s) {
  stampCanonical(g, "rolledPlan", cx, pb, s * 1.02);
}
function cardBox(g, cx, pb, s) {
  stampCanonical(g, "indexCards", cx, pb, s * 1.05);
}
function bouleOnBoard(g, cx, pb, s) {
  g.L = PROP;
  const lo = local(g, cx, pb, s);
  lo.box(-25, -2.4, 50, 3.4, K.oakTop, (u, v) => (v < 0.3 ? 1.36 : v > 0.7 ? 0.66 : 1.02));
  stampCanonical(g, "boule", cx, pb - Math.round(2 * s), s * 1.14);
}

/* lays a cluster of props along the counter: drops the least important ones until the rest fit,
   then spaces them evenly (never tighter than gapMin, never looser than gapMax) */
function packRow(items, x0, x1, gapMin, gapMax, align) {
  const list = items.slice();
  const need = () => list.reduce((a, it) => a + it.w, 0) + gapMin * Math.max(0, list.length - 1);
  while (list.length && need() > x1 - x0) {
    let drop = 0;
    list.forEach((it, i) => { if (it.keep < list[drop].keep) drop = i; });
    list.splice(drop, 1);
  }
  if (!list.length) return;
  const total = list.reduce((a, it) => a + it.w, 0);
  const gap = list.length > 1 ? clamp((x1 - x0 - total) / (list.length - 1), gapMin, gapMax) : 0;
  const used = total + gap * (list.length - 1);
  let x = align === "right" ? x1 - used : align === "center" ? (x0 + x1 - used) / 2 : x0;
  for (const it of list) { it.paint(Math.round(x + it.w / 2)); x += it.w + gap; }
}

/* ── layout: where everything goes, derived from the real positions of the copy and the signup ── */
function layout(W, H, form, text, compact) {
  const P = { W, H, compact, form, text, lamps: [], wins: [], stars: [], fire: null, jar: null, mug: null, rack: null };
  if (!compact) {
    P.s = clamp(W / 560, 1.05, 1.28);
    P.cy = H - 52;
    P.railY = P.cy - 42;
    const th = text ? (text.x1 - text.x0) / 2 : W * 0.21;
    const hw = clamp(Math.round(W * 0.05), 21, 38);
    const off = Math.min(th + 13 + hw, W / 2 - hw - 8 - 41);
    const cxL = Math.round(W / 2 - off), top = Math.max(12, Math.round(H * 0.062));
    P.wins.push({ cx: cxL, top, hw, bot: P.railY - 1, moon: true }, { cx: W - cxL, top, hw, bot: P.railY - 1 });
    P.zone = cxL - hw - 8;
    const x1 = W - 4, x0 = W - P.zone + 1, ow = x1 - x0;
    const mw = Math.round((ow * 0.6) / 2) * 2, mbot = P.cy - 16, my = mbot - (mw / 2 + 13);
    P.oven = { x0, x1, mcx: Math.round((x0 + x1) / 2), mw, my, mbot, bodyTop: my - 30, shTop: my - 54, chw: Math.round(ow * 0.24), stackTop: 0 };
    P.rack = { x0: 7, x1: P.zone - 7, yA: P.cy - 162, yB: P.cy - 104 };
  } else {
    P.s = clamp(W / 170, 1.06, 1.22);
    P.cy = H - 38;
    P.railY = P.cy - 24;
    const bandTop = form ? form.y1 + 8 : P.cy - 104;
    const hw = clamp(Math.round(W * 0.145), 21, 38);
    P.wins.push({ cx: Math.round(W * 0.24), top: bandTop + 6, hw, bot: P.railY - 1, moon: true });
    const ow = clamp(Math.round(W * 0.33), 46, 84), x1 = W - 4, x0 = x1 - ow;
    // On phones the little assistant stands directly below the oven ledge.
    const mbot = P.cy - (W < 238 ? 25 : 16);
    const mw = Math.round((ow * 0.6) / 2) * 2, my = mbot - (mw / 2 + 8);
    P.oven = { x0, x1, mcx: Math.round((x0 + x1) / 2), mw, my, mbot, bodyTop: my - 15, shTop: my - 27, chw: Math.round(ow * 0.24), stackTop: bandTop + 6 };
    P.zone = 0;
  }
  return P;
}

function paintScene(g, P, dark) {
  const { W } = g, { cy, s } = P, pb = cy + 9;
  paintWall(g, P);
  for (const w of P.wins) paintWindow(g, w, dark, P);
  if (P.rack && P.rack.x1 - P.rack.x0 > 39) {
    const { x0, x1, yA, yB } = P.rack, wide = x1 - x0 > 66;
    paintShelf(g, x0, x1, yA); paintShelf(g, x0, x1, yB);
    g.L = MOUNT;
    // the shelves hold what a baker stores, not what is for sale: the bread stays down by the oven
    stoneJar(g, x0 + 4, yA - 1, 14, 18);
    shelfBooks(g, x0 + 22, yA - 1);
    if (x1-x0>55) bottle(g, x0 + 48, yA - 1);
    if (wide) stoneJar(g, x1 - 17, yA - 1, 12, 13);
    bannetons(g, x0 + 15, yB - 1);
    plant(g, Math.min(x0 + 42,x1-9), yB, 0.58, MOUNT);
    g.L = MOUNT;
    if (wide) stoneJar(g, x1 - 17, yB - 1, 12, 14);
    if(x1-x0>50) wheat(g, x1 - 12, yB + 5);
  }
  const shadeY = P.compact ? P.wins[0].top + 16 : clamp((P.text?.y0 ?? 60) - 40, 9, 20);
  paintPendant(g, Math.round(W / 2), shadeY, P, dark);
  paintOven(g, P.oven, P);
  paintCounter(g, P);
  const it = (w, keep, fn) => ({ w: Math.round(w * s), keep, paint: (cx) => fn(cx) });
  // The desk is below the actions. Keep the display centred and pack the
  // props outwards so the jar, keyboard and two assistants have clear silhouettes.
  const scale = clamp(W / 875, .51, .68);
  const mid = Math.floor(W/2);
  const half = Math.ceil(62 * scale);
  P.screen = { mid, base: pb, scale };
  const still = studioScreen(dark);
  const stamp = (w,h,dx,dy,k) => {
    g.L=PROP;
    for(let i=0;i<Math.round(w*k);i++) for(let j=0;j<Math.round(h*k);j++){
      const p=4*(Math.floor(j/k)*w+Math.floor(i/k));
      if(still[p+3])g.px(dx+i,dy+j,[still[p],still[p+1],still[p+2]],still[p+3]/255);
    }
  };
  stamp(124,96,mid-half,pb-Math.round(93*scale),scale);
  if(W < 238){
    const jarScale = Math.min(.95, (mid-half-7)/37);
    starterJar(g,Math.round((mid-half)/2),pb,jarScale,P);
    stampCanonical(g,"claude",mid+half+Math.round((mid-half)/2),pb,Math.min(.88,(mid-half-4)/46));
    return;
  }
  const k = clamp(W/680,.68,.94);
  const petWidth = Math.round(69*k);
  P.pet={x:mid-half-petWidth-4,y:pb, scale:k};
  packRow([
    it(28, 4, cx=>plant(g,cx,pb,s*.86)),
    it(33, 9, cx=>starterJar(g,cx,pb,s,P)),
    it(36, 5, cx=>breadPlate(g,cx,pb,s)),
    it(19, 3, cx=>mug(g,cx,pb,s,P)),
    it(30, 6, cx=>notebooks(g,cx,pb,s)),
  ], 7, P.pet.x-6, 6, 22, "center");
  stampCanonical(g,"claude",mid+half+Math.ceil(29*k),pb,k);
  const rowStart = mid + half + Math.ceil(56 * k);
  // Anchor the board beside the oven, as in Resources. Packing it with the
  // other props can push the crust into the embers when another item fits.
  const hearthLeft = P.oven.mcx - P.oven.mw / 2;
  const loafScale = P.compact ? .78 : s;
  const boardHalf = Math.ceil(25 * loafScale);
  const loafX = Math.min(Math.round(P.oven.x0 - 2 * loafScale), hearthLeft - boardHalf - 6);
  // On narrow tablets the board sits lower, clear of the stone sill.
  if (loafX - boardHalf < rowStart) {
    bouleOnBoard(g, rowStart + 18, pb + 2, .68);
    return;
  }
  bouleOnBoard(g, loafX, pb, loafScale);
  const rowEnd = loafX - boardHalf - 6;
  if (rowEnd - rowStart < Math.round(56 * s)) {
    const laptopScale = (rowEnd - rowStart) / 56;
    if (laptopScale >= .6) {
      stampCanonical(g, dark ? "laptopDark" : "laptop", (rowStart + rowEnd) / 2, pb, laptopScale);
    }
    return;
  }
  packRow([
    it(56, 9, cx=>stampCanonical(g,dark?"laptopDark":"laptop",cx,pb,s*.93)),
    it(27, 4, cx=>cardBox(g,cx,pb,s)),
    it(31, 3, cx=>rolledPlan(g,cx,pb,s)),
  ],rowStart,rowEnd,6,24,"center");
}

// Animate just the pixels inside the screen and the small visitor beside it.
function deskFrame(out, P, time, dark, pet, screen){
  const {mid,base,scale} = P.screen;
  const x = mid-Math.ceil(62*scale), y=base-Math.round(93*scale);
  const frame=screen(time);
  for(let j=Math.ceil(8*scale);j<Math.floor(69*scale);j++){
    for(let i=Math.ceil(8*scale);i<Math.floor(116*scale);i++){
      const p=(Math.floor(j/scale)*124+Math.floor(i/scale))*4;
      const dest=((y+j)*P.W+x+i)*4;
      out[dest]=frame[p];out[dest+1]=frame[p+1];out[dest+2]=frame[p+2];
    }
  }
  if(!pet || !P.pet)return;
  const {scale:k}=P.pet, at=codexAt(time),set=pet[at.set],cells=set.frames[at.f];
  const left=P.pet.x+Math.round(at.dx*k), top=P.pet.y-Math.round(set.ground*k);
  for(let i=7;i<36;i++){
    const idx=(P.pet.y*P.W+left+Math.round(i*k))*4;
    for(let c=0;c<3;c++)out[idx+c]*=.66;
  }
  for(let j=0;j<Math.floor(48*k);j++)for(let i=0;i<Math.floor(44*k);i++){
    const color=cells[Math.floor(j/k)*44+Math.floor(i/k)];
    if(color<0)continue;
    const dest=((top+j)*P.W+left+i)*4;
    for(let c=0;c<3;c++)out[dest+c]=dark && color!==5 ? INK[color][c]*.68+8 : INK[color][c];
  }
}

function blur(a, W, H, r, it = 2) {
  const t = new Float32Array(a.length), inv = 1 / (2 * r + 1);
  for (let n = 0; n < it; n++) {
    for (let y = 0; y < H; y++) {
      const o = y * W; let s = 0;
      for (let x = -r; x <= r; x++) s += a[o + clamp(x, 0, W - 1)];
      for (let x = 0; x < W; x++) { t[o + x] = s * inv; s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; }
    }
    for (let x = 0; x < W; x++) {
      let s = 0;
      for (let y = -r; y <= r; y++) s += t[clamp(y, 0, H - 1) * W + x];
      for (let y = 0; y < H; y++) { a[y * W + x] = s * inv; s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; }
    }
  }
  return a;
}
function castFrom(g, test, dx, dy, r) {
  const { W, H, lay } = g, a = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - dx, sy = y - dy;
    if (sx >= 0 && sy >= 0 && sx < W && sy < H && test(lay[sy * W + sx])) a[y * W + x] = 1;
  }
  return blur(a, W, H, r, 2);
}

const BEAM_GAIN = [0.56, 0.5, 0.96, 0.26, 0.6, 0];
const MOON_VEIL = [0.56, 0.14, 0.9, 0.2, 0.42, 0];
const SUN_LIFT = [0.3, 0.34, 0.62, 0.2, 0.5, 0], SUN_VEIL = [0.5, 0.42, 0.2, 0.1, 0.16, 0];
function lampF(lp, x, y) {
  const dyp = y - lp.y;
  let f = Math.max(0, 1 - Math.hypot((x - lp.x) / lp.R, dyp / (lp.R * (lp.squash || 1))));
  if (dyp < 0) f *= lp.up + (1 - lp.up) * Math.exp(-((dyp / (lp.R * 0.16)) ** 2));
  return f;
}
const FIRE_GAIN = [0.3, 0.56, 1, 0.34, 0.9, 0.24];

/* how strongly a pixel belongs to the wall behind the words (1 inside, feathering out to 0) */
function calmMap(P, W, H) {
  const a = new Float32Array(W * H), F = 30;
  for (const r of [P.text, P.form]) {
    if (!r) continue;
    const x0 = r.x0 - 5, x1 = r.x1 + 5, y0 = r.y0 - 3, y1 = r.y1 + 4;
    for (let y = Math.max(0, y0 - F); y < Math.min(H, y1 + F); y++) for (let x = Math.max(0, x0 - F); x < Math.min(W, x1 + F); x++) {
      const d = Math.hypot(Math.max(0, x0 - x, x - x1), Math.max(0, y0 - y, y - y1));
      const v = d >= F ? 0 : smooth(0, 1, 1 - d / F);
      if (v > a[y * W + x]) a[y * W + x] = v;
    }
  }
  return a;
}
const CALM_NIGHT = 66, CALM_DAY = 198;

function lightScene(g, P, dark) {
  const { W, H, alb, lay, emi } = g, n = W * H;
  const lit = new Float32Array(n * 3), fireMap = new Float32Array(n), mote = new Float32Array(n);
  const calm = calmMap(P, W, H);

  // bloom: everything that emits light bleeds its own colour into the air around it
  const bR = new Float32Array(n), bG = new Float32Array(n), bB = new Float32Array(n);
  for (let p = 0; p < n; p++) if (emi[p] > 0) { bR[p] = alb[p * 3] * emi[p]; bG[p] = alb[p * 3 + 1] * emi[p]; bB[p] = alb[p * 3 + 2] * emi[p]; }
  const br = clamp(Math.round(W * 0.022), 6, 16);
  blur(bR, W, H, br); blur(bG, W, H, br); blur(bB, W, H, br);

  // soft cast shadows: wall furniture onto the plaster, props onto the counter top
  const shW = castFrom(g, (l) => l === MOUNT || l === PROP || l === TOP, 5, 4, 4);
  const shP = castFrom(g, (l) => l === PROP, 4, 2, 2);

  // parallel light through each window, slanting down to the right
  const beam = new Float32Array(n), dx = 0.5, dy = 0.866;
  for (const w of P.wins) {
    const xa = w.cx - w.hw + 4, xb = w.cx + w.hw - 4, ya = w.top + 5, yb = w.bot - 3, full = (xb - xa) / dx;
    for (let y = ya; y < Math.min(H, P.cy + 13); y++) {
      const xEnd = Math.min(W - 1, Math.ceil(xb + ((y - ya) * dx) / dy) + 1);
      for (let x = xa; x <= xEnd; x++) {
        const lo = Math.max((x - xb) / dx, (y - yb) / dy, 0), hi = Math.min((x - xa) / dx, (y - ya) / dy);
        if (hi <= lo) continue;
        const q = x * dy - y * dx;
        let v = Math.min(1, ((hi - lo) / full) * 1.15);
        v *= 0.44 + 0.56 * vnoise(q / 7, w.cx * 0.13, 21) + 0.2 * (vnoise(q / 2.4, w.cx * 0.07, 22) - 0.5);
        v *= Math.exp(-lo / (H * 0.8));
        if (v > beam[y * W + x]) beam[y * W + x] = v;
      }
    }
  }
  const haze = blur(Float32Array.from(beam), W, H, clamp(Math.round(W * 0.012), 4, 9), 2);
  blur(beam, W, H, 1, 1);

  for (let y = 0; y < H; y++) {
    const v = y / H;
    for (let x = 0; x < W; x++) {
      const p = y * W + x, i = p * 3, u = x / W, L = lay[p];
      if (emi[p] > 0) { lit[i] = alb[i]; lit[i + 1] = alb[i + 1]; lit[i + 2] = alb[i + 2]; continue; }
      const e = ((u - 0.5) / 0.62) ** 2 + ((v - 0.46) / 0.78) ** 2, vg = smooth(0.3, 1.3, e);
      const s = L === WALL ? shW[p] : L === TOP ? shP[p] : 0;
      const bm = (beam[p] * 0.66 + haze[p] * 0.62) * BEAM_GAIN[L];
      const bl = (bR[p] * 0.3 + bG[p] * 0.5 + bB[p] * 0.2) / 255;
      let r, gg, b, lampSum = 0;
      if (!dark) {
        // golden hour: a warm fill everywhere, the key light arriving as beams, glow and bloom
        const g1 = Math.exp(-(((u - 0.5) / 0.3) ** 2) - ((v - 0.34) / 0.5) ** 2);
        let mr = (0.86 + 0.15 * g1) * (1 - 0.18 * vg), mg = (0.755 + 0.185 * g1) * (1 - 0.28 * vg), mb = (0.61 + 0.23 * g1) * (1 - 0.4 * vg);
        if (s > 0) { const k = L === TOP ? 1.6 : 1; mr *= 1 - 0.22 * s * k; mg *= 1 - 0.3 * s * k; mb *= 1 - 0.38 * s * k; }
        const raw = beam[p] * 0.74 + haze[p] * 0.6, lift = 1 + raw * SUN_LIFT[L];
        r = Math.min(255, alb[i] * mr * lift); gg = Math.min(255, alb[i + 1] * mg * lift); b = Math.min(255, alb[i + 2] * mb * (1 + (lift - 1) * 0.8));
        const a = Math.min(0.7, raw * SUN_VEIL[L]);
        r += (255 - r) * a; gg += (242 - gg) * a; b += (202 - b) * a;
        for (const lp of P.lamps) {
          const f = lampF(lp, x, y);
          if (f > 0) { const k = f * f * lp.I * (lp.lg ? lp.lg[L] : 1); r += (255 - r) * k; gg += (232 - gg) * k; b += (176 - b) * k; lampSum += f; }
        }
        const k = Math.min(0.7, bl * 0.62);
        r += (255 - r) * k; gg += (242 - gg) * k; b += (206 - b) * k;
      } else {
        // evening: almost no fill, moonlight at the windows, lamp pools, bloom carrying its own colour
        const fill = (L === PROP ? 1.6 : L === TOP ? 1.4 : L === MOUNT ? 1.5 : 1) * (P.compact ? 1.22 : 1);
        let mr = 0.2 * fill, mg = 0.152 * fill, mb = 0.128 * fill, hz = 0;
        for (const w of P.wins) {
          const d = Math.hypot(Math.max(0, Math.abs(x - w.cx) - w.hw), Math.max(0, w.top - y, y - w.bot));
          const f = Math.exp(-((d / 60) ** 2));
          mr += 0.012 * f; mg += 0.024 * f; mb += 0.042 * f;
        }
        for (const lp of P.lamps) {
          let f = lampF(lp, x, y);
          if (f > 0) { f = f * f * (3 - 2 * f) * (lp.lg ? lp.lg[L] : 1); mr += f * lp.I; mg += f * lp.I * 0.76; mb += f * lp.I * 0.5; hz += f * lp.I; lampSum += f; }
        }
        const dim = (1 - 0.3 * vg) * (1 - 0.44 * s);
        r = alb[i] * mr * dim + hz * 12; gg = alb[i + 1] * mg * dim + hz * 7; b = alb[i + 2] * mb * dim + hz * 3;
        // moonlight stays a soft veil: only the blurred shaft
        const a = haze[p] * MOON_VEIL[L] * (P.compact ? 0.2 : 0.34);
        r += (255 - r) * a * 0.5; gg += (255 - gg) * a * 0.66; b += (255 - b) * a * 0.92;
        r += (255 - r) * (bR[p] / 255) * 0.85; gg += (255 - gg) * (bG[p] / 255) * 0.85; b += (255 - b) * (bB[p] / 255) * 0.85;
      }
      // the wall behind the words stays calm: never bright in the evening, never dim by day
      if (calm[p] > 0 && L===WALL) {
        const blend=calm[p]*.94;
        r+=((dark?53:240)-r)*blend; gg+=((dark?32:214)-gg)*blend; b+=((dark?21:179)-b)*blend;
        const lum = r * 0.3 + gg * 0.5 + b * 0.2;
        if (dark && lum > CALM_NIGHT) {
          const k = 1 + (CALM_NIGHT / lum - 1) * calm[p];
          r *= k; gg *= k; b *= k;
        } else if (!dark && lum < CALM_DAY) {
          // lift towards sunlit plaster instead of scaling, so the tone never turns yellow
          const a = clamp((CALM_DAY - lum) / (228 - lum), 0, 1) * calm[p];
          r += (250 - r) * a; gg += (230 - gg) * a; b += (198 - b) * a;
        }
      }
      lit[i] = r; lit[i + 1] = gg; lit[i + 2] = b;
      // no dust drifts behind the words
      mote[p] = calm[p] > 0.05 ? 0 : dark ? lampSum * 0.7 + bm * 0.4 : bm + lampSum * 0.3;
    }
  }

  // firelight falloff (the flicker itself is applied per frame)
  let fr = null;
  if (P.fire) {
    const { x: fx, y: fy, o } = P.fire, Rf = clamp(W * 0.2, 124, 146), sc = dark ? 1 : 0.42;
    fr = { x0: Math.max(0, Math.floor(fx - Rf)), x1: Math.min(W, Math.ceil(fx + Rf)), y0: Math.max(0, Math.floor(fy - Rf * 0.85)), y1: Math.min(H, Math.ceil(fy + Rf * 0.85)) };
    for (let y = fr.y0; y < fr.y1; y++) for (let x = fr.x0; x < fr.x1; x++) {
      const p = y * W + x;
      if (emi[p] > 0) continue;
      const ins = mouthInset(o, y);
      if (ins >= 0 && x >= o.mcx - o.mw / 2 + ins && x < o.mcx + o.mw / 2 - ins) continue;
      const f = Math.max(0, 1 - Math.hypot((x - fx) / Rf, (y - fy) / (Rf * 0.85)));
      fireMap[p] = f * f * FIRE_GAIN[lay[p]] * sc * (1 - calm[p]);
    }
  }
  return { lit, fireMap, mote, fr };
}

/* ── print: small warm palette + 4x4 ordered dither between the two nearest inks ── */
const PAL = [
  "#120a07", "#1c110b", "#281810", "#352015", "#45291a", "#573320", "#6b3f27", "#80502f", "#96613b", "#ab7448",
  "#bf8858", "#d09c6c", "#ddb183", "#e8c59b", "#f0d6b3", "#f6e4c9", "#faeedb", "#fdf6ea",
  "#7a3519", "#9a4826", "#b85c33", "#cf7443", "#e08c54",
  "#f0a25a", "#f8c676", "#fde3a0", "#fff4d2",
  "#0e1520", "#16202e", "#1f2d40", "#2c3f57", "#3f5876", "#5a7ba0", "#7fa3c4", "#a9c5dc", "#cfe0ea", "#e6ecea",
  "#2c3519", "#47552b", "#687a3c", "#8f9a52", "#b4b874",
].map(C);
/* inks only mix inside their own family (warm, blue, green); across families only where both are
   very light or both very dark, so shadows never break into stray cool or green speckles */
const FAM = PAL.map((c, i) => (i < 27 ? 0 : i < 37 ? 1 : 2)), LUM = PAL.map((c) => c[0] * 0.3 + c[1] * 0.5 + c[2] * 0.2);
const NP = PAL.length, PR = new Uint8Array(NP), PG = new Uint8Array(NP), PB = new Uint8Array(NP);
PAL.forEach((c, i) => { PR[i] = c[0]; PG[i] = c[1]; PB[i] = c[2]; });
const LUT = new Uint32Array(64 * 64 * 64);
const BAYER = Uint8Array.from([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], (v) => Math.round(((v + 0.5) / 16) * 255));
const WR = 0.3, WG = 0.5, WB = 0.2;
function lutEntry(key) {
  const r = ((key >> 12) & 63) * 4 + 2, gg = ((key >> 6) & 63) * 4 + 2, b = (key & 63) * 4 + 2;
  // cool and green inks are only offered to colours that really lean that way
  const okB = b > r * 0.8, okG = gg > b + 40 && r - gg < 14;
  const offered = (i) => FAM[i] === 0 || (FAM[i] === 1 ? okB : okG);
  let c1 = 0, bd = 1e12;
  for (let i = 0; i < NP; i++) {
    if (!offered(i)) continue;
    const d = WR * (r - PR[i]) ** 2 + WG * (gg - PG[i]) ** 2 + WB * (b - PB[i]) ** 2;
    if (d < bd) { bd = d; c1 = i; }
  }
  let c2 = c1, bt = 0, be = bd;
  const er = r - PR[c1], eg = gg - PG[c1], eb = b - PB[c1];
  for (let j = 0; j < NP; j++) {
    if (j === c1 || !offered(j)) continue;
    if (FAM[j] !== FAM[c1] && !(LUM[j] >= 200 && LUM[c1] >= 200) && !(LUM[j] <= 84 && LUM[c1] <= 84)) continue;
    const vr = PR[j] - PR[c1], vg = PG[j] - PG[c1], vb = PB[j] - PB[c1];
    const len2 = WR * vr * vr + WG * vg * vg + WB * vb * vb;
    if (len2 > 5200) continue;
    const t = clamp((WR * er * vr + WG * eg * vg + WB * eb * vb) / len2, 0, 0.5);
    if (t <= 0.01) continue;
    const err = WR * (er - t * vr) ** 2 + WG * (eg - t * vg) ** 2 + WB * (eb - t * vb) ** 2 + 0.03 * len2;
    if (err < be) { be = err; c2 = j; bt = t; }
  }
  return (1 << 24) | (Math.round(bt * 255) << 16) | (c2 << 8) | c1;
}
function printRect(src, out, W, x0, y0, x1, y1) {
  for (let y = y0; y < y1; y++) {
    const row = (y & 3) << 2;
    let i = (y * W + x0) * 3, o = (y * W + x0) * 4;
    for (let x = x0; x < x1; x++, i += 3, o += 4) {
      const r = src[i], gg = src[i + 1], b = src[i + 2];
      const key = ((r <= 0 ? 0 : r >= 255 ? 63 : r >> 2) << 12) | ((gg <= 0 ? 0 : gg >= 255 ? 63 : gg >> 2) << 6) | (b <= 0 ? 0 : b >= 255 ? 63 : b >> 2);
      let e = LUT[key];
      if (!e) e = LUT[key] = lutEntry(key);
      const idx = ((e >>> 16) & 255) > BAYER[row | (x & 3)] ? (e >>> 8) & 255 : e & 255;
      out[o] = PR[idx]; out[o + 1] = PG[idx]; out[o + 2] = PB[idx]; out[o + 3] = 255;
    }
  }
}

/* ── stage: measure, build once per theme and size, then animate only what lives ── */
export function mountStudio(canvas) {
  const hero=canvas.closest('.hero');
  let disposed=false, pet=null;
  loadCodexPet().then(data=>{if(!disposed){pet=data;run()}});
  const ctx = canvas.getContext("2d");
  const root = document.documentElement;
  const formEl = hero.querySelector(".actions"), copyEl = hero.querySelector(".hero-title");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const compactMq = matchMedia("(max-width: 979.98px)");
  let geo = null, built = {}, frameImg = null, visible = true;
  const started = performance.now();

  function measure() {
    const hr = hero.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    if (hr.width < 40 || hr.height < 40) return null;
    const cell = Math.max(1, Math.round(2 * dpr)) / dpr;
    const W = Math.ceil(hr.width / cell), H = Math.ceil(hr.height / cell);
    const ox = Math.round(((hr.width - W * cell) / 2) * dpr) / dpr, oy = hr.height - H * cell;
    const fine = (r) => ({
      x0: Math.round((r.left - hr.left - ox) / cell), y0: Math.round((r.top - hr.top - oy) / cell),
      x1: Math.round((r.right - hr.left - ox) / cell), y1: Math.round((r.bottom - hr.top - oy) / cell),
    });
    let text = null;
    if (copyEl) {
      const title=copyEl.getBoundingClientRect(), lede=hero.querySelector('.lede').getBoundingClientRect();
      text=fine({top:title.top,bottom:lede.bottom,left:Math.min(title.left,lede.left),right:Math.max(title.right,lede.right)});
    }
    const form = fine(formEl.getBoundingClientRect());
    const key = [W, H, cell, compactMq.matches, form && [form.x0, form.y0, form.x1, form.y1], text && [text.x0, text.y0, text.x1, text.y1]].join("|");
    return { W, H, cell, ox, key, form, text, compact: compactMq.matches };
  }

  function build(dark) {
    const { W, H } = geo;
    const P = layout(W, H, geo.form, geo.text, geo.compact);
    const g = makeScene(W, H);
    paintScene(g, P, dark);
    const L = lightScene(g, P, dark);
    const base = new Uint8ClampedArray(W * H * 4);
    // the static print already holds the fire's resting light, so a still frame is complete
    const rest = new Float32Array(L.lit);
    if (L.fr) addFire(rest, g.alb, L, W, 0.86);
    printRect(rest, base, W, 0, 0, W, H);
    return { P, g, L, base, screen:studioScreen.bind(null,dark), scr: new Float32Array(W * H * 3) };
  }

  function addFire(dst, alb, L, W, k) {
    const { fr, fireMap, lit } = L;
    for (let y = fr.y0; y < fr.y1; y++) {
      let p = y * W + fr.x0, i = p * 3;
      for (let x = fr.x0; x < fr.x1; x++, p++, i += 3) {
        const f = fireMap[p] * k;
        dst[i] = lit[i] + (alb[i] + 16) * f; dst[i + 1] = lit[i + 1] + (alb[i + 1] * 0.55 + 7) * f; dst[i + 2] = lit[i + 2] + (alb[i + 2] * 0.22 + 1) * f;
      }
    }
  }

  const FLAME = fireColors.map(C);
  function paintFlames(S, t, k) {
    const { scr, P } = S, W = geo.W, o = P.fire.o, R = o.mw / 2, mh = o.mbot - o.my;
    const put = (x, y, c) => {
      const p = y * W + x;
      if (S.g.lay[p] === PROP) return;
      const i = p * 3;
      scr[i] = c[0]; scr[i + 1] = c[1]; scr[i + 2] = c[2];
    };
    for (let y = o.my; y <= o.mbot; y++) {
      const ins = mouthInset(o, y), xa = Math.round(o.mcx - R) + ins, xb = Math.round(o.mcx + R) - ins;
      for (let x = xa; x < xb; x++) {
        const yy = (o.mbot - y) / mh, ddx = (x - o.mcx + 0.5) / R;
        let f = (1 - yy * 1.12) * (1 - Math.abs(ddx) ** 2.2 * 0.82);
        f += (vnoise(x / 3.1, (y + t * 30) / 6, 5) - 0.5) * 0.59 * (0.42 + yy) + (vnoise(x / 6.5, (y + t * 17) / 10, 8) - 0.5) * 0.3;
        f = fireLevel(f, k, yy, ddx) * (FLAME.length - 1);
        const n = f | 0;
        put(x, y, mix(FLAME[n], FLAME[n + 1], f - n));
      }
    }
    // charred logs with breathing embers, in front of the flames
    const ly = o.mbot, beat = Math.floor(t * 4);
    for (let x = -Math.round(R * 0.62); x < Math.round(R * 0.62); x++) {
      const px = o.mcx + x;
      put(px, ly, C("#58240f")); put(px, ly - 1, C("#883512"));
      if (Math.abs(x) < R * 0.46) put(px, ly - 2, hash(x >> 1, beat, 31) > 0.62 ? K.ember : C("#a04818"));
      if (Math.abs(x) < R * 0.3) put(px, ly - 3, hash(x >> 1, beat, 37) > 0.7 ? K.orange : C("#b5551e"));
    }
    for (let s = 0; s < 4; s++) {
      const ph = (t * 0.42 + s * 0.27) % 1;
      const sx = Math.round(o.mcx + (hash(s, Math.floor(t * 0.42 + s * 0.27), 33) - 0.5) * R * 1.2), sy = Math.round(o.mbot - mh * 0.35 - ph * mh * 0.6);
      const ins = mouthInset(o, sy);
      if (ph < 0.8 && ins >= 0 && Math.abs(sx - o.mcx) < R - ins - 1) put(sx, sy, ph < 0.4 ? K.fireCore : K.fire);
    }
  }

  function draw(now) {
    if (!geo) return;
    const dark = root.dataset.theme === "dark", id = dark ? "dark" : "light";
    const S = built[id] || (built[id] = build(dark));
    const { W, H } = geo, { P, g, L, base, scr } = S;
    const out = frameImg.data;
    out.set(base);
    const t = reduce.matches ? 2.4 : (now - started) / 1000;

    // 1. hearth: flickering light on everything near the mouth, then the flames themselves
    if (L.fr) {
      const k = 0.84 + (vnoise(t * 3.1, 0, 3) - 0.5) * 0.3 + Math.sin(t * 9.1) * 0.025;
      addFire(scr, g.alb, L, W, k);
      paintFlames(S, t, k);
      printRect(scr, out, W, L.fr.x0, L.fr.y0, L.fr.x1, L.fr.y1);
    }
    // 2. starter: bubbles rise through the jar and pop at the surface
    if (P.jar) {
      const j = P.jar, inFire = L.fr && j.x >= L.fr.x0 && j.x1 <= L.fr.x1 && j.y0 >= L.fr.y0 && j.y1 <= L.fr.y1;
      const src = inFire ? scr : L.lit;
      for (let b = 0; b < 6; b++) {
        const period = 3.6 + hash(b, 1, 13) * 3.4, ph = ((t + hash(b, 2, 13) * 9) % period) / period, cyc = Math.floor((t + hash(b, 2, 13) * 9) / period);
        const bx = j.x + 3 + Math.floor(hash(b, cyc, 14) * (j.x1 - j.x - 9)), by = Math.round(j.y1 - 2 - ph * (j.y1 - j.y0 - 3));
        const size = ph > 0.55 ? 3 : 2;
        for (let yy = 0; yy < size; yy++) for (let xx = 0; xx < size; xx++) {
          const p = (by + yy) * W + bx + xx, i = p * 3, k = xx === 0 && yy === 0 ? 1.1 : 0.8, o = p * 4;
          const e = lutEntry(((clamp(src[i] * k, 0, 255) >> 2) << 12) | ((clamp(src[i + 1] * k, 0, 255) >> 2) << 6) | (clamp(src[i + 2] * k, 0, 255) >> 2));
          out[o] = PR[e & 255]; out[o + 1] = PG[e & 255]; out[o + 2] = PB[e & 255];
        }
      }
    }
    // 3. steam curling off the coffee
    if (P.mug && !reduce.matches) {
      for (let s = 0; s < 4; s++) {
        const ph = (t * 0.42 + s * 0.25) % 1, a = Math.sin(ph * Math.PI);
        const sx = Math.round(P.mug.x + Math.sin(ph * 5 + s * 2.1) * 2.4), sy = Math.round(P.mug.y - ph * 17);
        if (a < 0.35 || sy < 0) continue;
        for (const [ax, ay] of a > 0.8 ? [[0, 0], [1, 0], [0, -1]] : [[0, 0]]) {
          const o = ((sy + ay) * W + sx + ax) * 4;
          out[o] += (dark ? 150 - out[o] : 255 - out[o]) * 0.62; out[o + 1] += (dark ? 128 - out[o + 1] : 250 - out[o + 1]) * 0.62; out[o + 2] += (dark ? 110 - out[o + 2] : 238 - out[o + 2]) * 0.62;
        }
      }
    }
    // 4. dust turning in the light
    if (!reduce.matches) {
      const N = Math.round(clamp(W / 14, 14, 52));
      for (let m = 0; m < N; m++) {
        const mx = Math.round((hash(m, 1, 11) * W + Math.sin(t * 0.23 + m * 1.9) * 7 + t * (0.7 + (m % 3) * 0.4)) % W);
        const my = Math.round(((hash(m, 2, 11) * P.cy - t * (1.1 + (m % 4) * 0.35)) % P.cy + P.cy) % P.cy);
        const p = my * W + mx, vis = L.mote[p] * (0.55 + 0.45 * Math.sin(t * 1.4 + m * 2.3));
        if (vis < 0.16 || g.emi[p] > 0) continue;
        const o = p * 4, a = clamp(vis * 1.5, 0.3, 0.9);
        out[o] += (255 - out[o]) * a; out[o + 1] += ((dark ? 214 : 246) - out[o + 1]) * a; out[o + 2] += ((dark ? 150 : 214) - out[o + 2]) * a;
      }
      // 5. stars
      for (let s = 0; s < P.stars.length; s += 2) {
        if (hash(s, Math.floor(t * 1.6), 19) > 0.14) continue;
        const o = (P.stars[s + 1] * W + P.stars[s]) * 4;
        out[o] = 63; out[o + 1] = 88; out[o + 2] = 118;
      }
    }
    deskFrame(out,P,reduce.matches?19:(t+10)%26,dark,pet,S.screen);
    ctx.putImageData(frameImg,0,0);
    if (!hero.dataset.live) hero.dataset.live = "1";
  }

  function resize() {
    const m = measure();
    if (!m) return false;
    if (geo && m.key === geo.key) return true;
    geo = m; built = {};
    canvas.width = m.W; canvas.height = m.H;
    canvas.style.width = m.W * m.cell + "px"; canvas.style.height = m.H * m.cell + "px"; canvas.style.left = m.ox + "px";
    frameImg = ctx.createImageData(m.W, m.H);
    return true;
  }

  function run() {
    clearTimeout(timer);
    if (disposed || !visible || document.hidden || !resize()) return;
    draw(performance.now());
    if (!reduce.matches) timer=setTimeout(runFrame,96);
  }
  function runFrame(){
    if (disposed || !visible || document.hidden || reduce.matches) return;
    draw(performance.now());
    timer=setTimeout(runFrame,96);
  }
  let timer=0, pending=0;
  const relayout=()=>{clearTimeout(pending);pending=setTimeout(run,80)};
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()},{rootMargin:'120px'});
  io.observe(canvas);
  const ro=new ResizeObserver(relayout);
  for(const el of [hero, formEl, copyEl])ro.observe(el);
  const theme=new MutationObserver(run);
  theme.observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.fonts.ready.then(run);
  document.addEventListener('visibilitychange',run);
  reduce.addEventListener('change',run);
  compactMq.addEventListener('change',relayout);
  run();
  return ()=>{
    disposed=true;
    clearTimeout(timer);clearTimeout(pending);
    io.disconnect();ro.disconnect();theme.disconnect();
    document.removeEventListener('visibilitychange',run);
    reduce.removeEventListener('change',run);
    compactMq.removeEventListener('change',relayout);
  };
}
