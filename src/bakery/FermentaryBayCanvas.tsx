import { useEffect, useRef } from "react";
import { size, paintFine, prebuild, hi } from "./scene.mjs";
import { loadCodexPet } from "./WalkInCounter";

const CROP = { x: 286, y: 0, w: 118, h: 304 };
const CW = 44;
const CH = 48;
const INK = [
  [18, 18, 46],
  [35, 35, 95],
  [58, 91, 217],
  [85, 135, 251],
  [127, 163, 255],
  [143, 243, 240],
];
const BLINK = [0.2545, 0.3545, 0.4545, 0.5818, 0.7091, 1];

export function FermentaryBayCanvas({ theme }: { theme: "light" | "dark" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ImageData === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const SW = size.w * hi;
    const SH = size.h * hi;
    const cw = CROP.w * hi;
    const ch = CROP.h * hi;
    const full = new Uint8ClampedArray(SW * SH * 4);
    const outImg = new ImageData(cw, ch);
    const onTopLocal = (124 - CROP.y) * hi;

    let pet: Awaited<ReturnType<typeof loadCodexPet>> = null;
    let alive = true;
    const started = performance.now();
    let next = 0;
    let raf = 0;

    function stampCodex(buf: Uint8ClampedArray, t: number, dark: boolean) {
      if (!pet) return;
      const c = t % 18;
      const working = t > 0 && c >= 7 && c < 14;
      const set = working ? "work" : "idle";
      const f = working
        ? Math.floor((((c - 7) % 1.64) / 1.64) * 6) % 6
        : t === 0
          ? 0
          : BLINK.findIndex((end) => (t % 6.6) / 6.6 < end);
      const { frames, ground } = pet[set];
      const cells = frames[f];
      const x0 = 16;
      const y0 = onTopLocal - ground;

      for (let sy = 1; sy <= 3; sy++) {
        const k = sy === 1 ? 0.74 : sy === 2 ? 0.86 : 0.94;
        for (let tx = 8 + sy; tx < CW - 8 - sy; tx++) {
          const i = ((onTopLocal + sy) * cw + x0 + tx) * 4;
          for (let q = 0; q < 3; q++) buf[i + q] *= k;
        }
      }
      for (let ty = 0; ty < CH; ty++) {
        for (let tx = 0; tx < CW; tx++) {
          const k = cells[ty * CW + tx];
          if (k < 0) continue;
          let [r, g, b] = INK[k];
          if (dark && k !== 5) {
            r = r * 0.56 + 10;
            g = g * 0.49 + 7;
            b = b * 0.52 + 6;
          }
          const i = ((y0 + ty) * cw + x0 + tx) * 4;
          buf[i] = r;
          buf[i + 1] = g;
          buf[i + 2] = b;
          buf[i + 3] = 255;
        }
      }
    }

    function stampClaude(buf: Uint8ClampedArray, t: number, dark: boolean) {
      const pal = {
        o: dark ? [22, 11, 8] : [58, 28, 18],
        c: dark ? [154, 78, 52] : [214, 112, 74],
        l: dark ? [184, 102, 72] : [236, 146, 108],
        C: dark ? [120, 56, 36] : [178, 82, 50],
        e: dark ? [18, 10, 8] : [36, 18, 14],
      };
      const cyc = t % 12;
      const hop = t > 0 && cyc > 4.2 && cyc < 4.55 ? -4 : 0;
      const wave = t > 0 && cyc > 8.0 && cyc < 9.1;
      const blink = t > 0 && t % 5.4 > 5.22;
      const x0 = 182;
      const baseY = onTopLocal - 24;
      const y0 = baseY + hop;

      const px = (x: number, y: number, col: number[]) => {
        const X = x0 + x;
        const Y = y0 + y;
        if (X < 0 || Y < 0 || X >= cw || Y >= ch) return;
        const i = (Y * cw + X) * 4;
        buf[i] = col[0];
        buf[i + 1] = col[1];
        buf[i + 2] = col[2];
        buf[i + 3] = 255;
      };
      const rect = (x: number, y: number, w: number, h: number, col: number[]) => {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, col);
      };
      const rrect = (x: number, y: number, w: number, h: number, col: number[]) => {
        for (let j = 0; j < h; j++) {
          for (let i = 0; i < w; i++) {
            if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue;
            px(x + i, y + j, col);
          }
        }
      };

      for (let j = 0; j < 3; j++) {
        for (let i = 3 + j; i < 33 - j; i++) {
          const idx = ((baseY + 26 + j) * cw + x0 + i) * 4;
          const k = hop ? 0.86 : j === 0 ? 0.72 : j === 1 ? 0.84 : 0.93;
          buf[idx] *= k;
          buf[idx + 1] *= k;
          buf[idx + 2] *= k;
        }
      }
      for (const lx of [6, 11, 22, 27]) {
        rect(lx - 1, 20, 4, 7, pal.o);
        rect(lx, 20, 2, 6, pal.C);
        px(lx, 20, pal.c);
      }
      rrect(-1, 10, 6, 7, pal.o);
      rect(0, 11, 4, 5, pal.c);
      rect(0, 11, 4, 1, pal.l);
      const wy = wave ? -6 : 0;
      rrect(31, 10 + wy, 6, 7, pal.o);
      rect(32, 11 + wy, 4, 5, pal.c);
      rect(32, 11 + wy, 4, 1, pal.l);
      rrect(3, 1, 30, 20, pal.o);
      rrect(4, 2, 28, 18, pal.c);
      rect(5, 2, 26, 2, pal.l);
      rect(4, 3, 2, 15, pal.l);
      rect(29, 3, 3, 16, pal.C);
      rect(5, 18, 26, 2, pal.C);
      if (blink) {
        rect(8, 10, 4, 2, pal.e);
        rect(24, 10, 4, 2, pal.e);
      } else {
        rect(9, 7, 3, 6, pal.e);
        rect(24, 7, 3, 6, pal.e);
      }
    }

    function draw(now = performance.now()) {
      if (!alive || !ctx) return;
      const before = performance.now();
      const dark = document.documentElement.dataset.theme === "dark";
      const curTheme = dark ? "dark" : "light";
      const t = reduce.matches ? 0 : (now - started) / 1000;
      paintFine(full, { theme: curTheme, t, slices: true, cards: true, noMelt: true });
      const out = outImg.data;
      const row = cw * 4;
      for (let j = 0; j < ch; j++) {
        const from = ((CROP.y * hi + j) * SW + CROP.x * hi) * 4;
        out.set(full.subarray(from, from + row), j * row);
      }
      for (let y = 360; y < 576; y++) {
        for (let dx = 0; dx < 2; dx++) {
          const dst = (y * cw + 234 + dx) * 4;
          const src = (y * cw + 232 + dx) * 4;
          out[dst] = out[src];
          out[dst + 1] = out[src + 1];
          out[dst + 2] = out[src + 2];
          out[dst + 3] = 255;
        }
      }
      for (let y = onTopLocal - 22; y <= onTopLocal + 4; y++) {
        for (let x = 180; x < 204; x++) {
          const dst = (y * cw + x) * 4;
          const src = (y * cw + x + 24) * 4;
          out[dst] = out[src];
          out[dst + 1] = out[src + 1];
          out[dst + 2] = out[src + 2];
          out[dst + 3] = 255;
        }
      }
      stampCodex(out, t, dark);
      stampClaude(out, t, dark);
      ctx.putImageData(outImg, 0, 0);
      next = now + Math.max(110, (performance.now() - before) * 4);
    }

    function tick(now: number) {
      if (!alive) return;
      raf = requestAnimationFrame(tick);
      if (now >= next) draw(now);
    }

    function run() {
      cancelAnimationFrame(raf);
      draw();
      if (!reduce.matches && !document.hidden) raf = requestAnimationFrame(tick);
    }

    loadCodexPet().then((loaded) => {
      if (!alive || !loaded) return;
      pet = loaded;
      draw();
    });

    const onVis = () => run();
    document.addEventListener("visibilitychange", onVis);
    reduce.addEventListener("change", onVis);
    run();

    const idleTimer = window.setTimeout(() => {
      const idle =
        (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback ||
        ((fn: () => void) => window.setTimeout(fn, 150));
      idle(() => {
        if (!alive) return;
        const other = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        prebuild({ theme: other, slices: true, cards: true, noMelt: true });
      });
    }, 450);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener("change", onVis);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="bay-slice"
      width={236}
      height={608}
      role="img"
      aria-label="Framed Fermentary table print hanging above Gustav working at his silver laptop behind the bakery counter with Codex and Claude beside him, a sourdough starter, slice of bread and coffee behind the glass, and the oak base below."
    />
  );
}
