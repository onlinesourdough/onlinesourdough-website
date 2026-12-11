import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { size, paintFine, prebuild, hi, codex as spot } from "./scene.mjs";
import { Chevron } from "./BakeryIcons";

type PetSet = { ground: number; frames: Int8Array[] };
type PetData = Record<string, PetSet>;

const CW = spot.w * hi;
const CH = spot.h * hi;
const INK = [
  [18, 18, 46],
  [35, 35, 95],
  [58, 91, 217],
  [85, 135, 251],
  [127, 163, 255],
  [143, 243, 240],
];
const BLINK = [0.2545, 0.3545, 0.4545, 0.5818, 0.7091, 1];
const STRIDE = 1.6;

let cachedPet: PetData | null = null;
let petPromise: Promise<PetData | null> | null = null;

function decodeRLE(str: string) {
  const cells = new Int8Array(CW * CH).fill(-1);
  let i = 0;
  let out = 0;
  while (i < str.length && out < cells.length) {
    const ch = str[i++];
    const v = ch === "_" ? -1 : ch.charCodeAt(0) - 97;
    let n = 0;
    while (i < str.length && str.charCodeAt(i) >= 48 && str.charCodeAt(i) <= 57) {
      n = n * 10 + (str.charCodeAt(i++) - 48);
    }
    const count = n || 1;
    for (let k = 0; k < count && out < cells.length; k++) cells[out++] = v;
  }
  return cells;
}

export function loadCodexPet(): Promise<PetData | null> {
  if (cachedPet) return Promise.resolve(cachedPet);
  if (!petPromise) {
    petPromise = fetch("/assets/bakery/codex.json")
      .then((r) => r.json())
      .then((raw: Record<string, { ground: number; frames: string[] }>) => {
        cachedPet = Object.fromEntries(
          Object.entries(raw).map(([name, d]) => [name, { ground: d.ground, frames: d.frames.map(decodeRLE) }]),
        );
        return cachedPet;
      })
      .catch(() => null);
  }
  return petPromise;
}

function codexAt(t: number) {
  const idle = () => ({ set: "idle", f: t === 0 ? 0 : BLINK.findIndex((end) => (t % 6.6) / 6.6 < end), dx: 0 });
  const c = t % 26;
  if (t === 0 || c < 7) return idle();
  if (c < 7 + STRIDE) {
    const u = (c - 7) / STRIDE;
    return { set: "right", f: Math.floor(u * 8) % 8, dx: Math.round(u * spot.walk * hi) };
  }
  if (c < 18) {
    return { set: "work", f: Math.floor((((c - 7 - STRIDE) % 1.64) / 1.64) * 6) % 6, dx: spot.walk * hi };
  }
  if (c < 18 + STRIDE) {
    const u = (c - 18) / STRIDE;
    return { set: "left", f: Math.floor(u * 8) % 8, dx: Math.round((1 - u) * spot.walk * hi) };
  }
  return idle();
}

const BAYS = [
  {
    n: "01",
    kicker: "Follow along",
    title: "Content",
    description: "Find an idea worth trying. See how I run my own business this way, and adapt what fits yours.",
    cta: "Explore Content",
    href: "https://www.youtube.com/@gustavonline",
    external: true,
    left: "2.976%",
    crop: "34,0,118,180",
  },
  {
    n: "02",
    kicker: "Do it yourself",
    title: "Resources",
    description: "Start on a real task yourself. Guides, methods and templates show you what to structure first.",
    cta: "Explore Resources",
    href: "https://resources.onlinesourdough.com/",
    external: true,
    left: "25.595%",
    crop: "148,0,118,180",
  },
  {
    n: "03",
    kicker: "Done with you",
    title: "The Fermentary",
    description: "Build your starter with me. In ongoing 1:1 sessions we structure your data and context.",
    cta: "Explore The Fermentary",
    href: "/fermentary",
    external: false,
    left: "52.976%",
    crop: "286,0,118,180",
  },
  {
    n: "04",
    kicker: "Done for you",
    title: "Complete Bakes",
    description: "Hand over a problem you want solved. We agree on the result, and I take it from scoping to rollout.",
    cta: "Explore Complete Bakes",
    href: "#complete-bakes",
    id: "complete-bakes",
    external: false,
    left: "75.595%",
    crop: "400,0,118,180",
  },
] as const;

export function WalkInCounter({ theme }: { theme: "light" | "dark" }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ImageData === "undefined") return;

    const SW = size.w * hi;
    const SH = size.h * hi;
    const fine = new ImageData(SW, SH);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqWide = window.matchMedia("(min-width: 1200px)");

    const canvases = Array.from(stage.querySelectorAll<HTMLCanvasElement>("canvas[data-crop]"));
    const targets = canvases
      .map((canvas) => {
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;
        const [x, y, w, h] = (canvas.dataset.crop || "0,0,1,1").split(",").map(Number);
        const whole = canvas.classList.contains("room");
        return { canvas, ctx, x, y, w, h, whole, image: new ImageData(w * hi, h * hi), onScreen: true };
      })
      .filter((t): t is NonNullable<typeof t> => t !== null);

    let pet: PetData | null = cachedPet;
    let alive = true;
    const started = performance.now();
    let next = 0;
    let raf = 0;

    const showing = (t: (typeof targets)[number]) => t.onScreen && t.canvas.offsetParent !== null;
    const seconds = (now: number) => (reduce.matches ? 0 : (now - started) / 1000);

    function stampCodex(t: number, dark: boolean) {
      if (!pet) return;
      const at = codexAt(t);
      const { frames, ground } = pet[at.set];
      const cells = frames[at.f];
      const d = fine.data;
      const x0 = spot.x * hi + at.dx;
      const y0 = spot.y * hi - ground;

      for (let sy = 1; sy <= 3; sy++) {
        const k = sy === 1 ? 0.74 : sy === 2 ? 0.86 : 0.94;
        for (let tx = 8 + sy; tx < CW - 8 - sy; tx++) {
          const i = ((spot.y * hi + sy) * SW + x0 + tx) * 4;
          for (let c = 0; c < 3; c++) d[i + c] *= k;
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
          const i = ((y0 + ty) * SW + x0 + tx) * 4;
          d[i] = r;
          d[i + 1] = g;
          d[i + 2] = b;
        }
      }
    }

    function draw(now = performance.now()) {
      if (!alive) return;
      const live = targets.filter(showing);
      if (!live.length) return;
      const before = performance.now();
      const dark = document.documentElement.dataset.theme === "dark";
      const curTheme = dark ? "dark" : "light";
      const t = seconds(now);
      const slicesOnly = !live.some((target) => target.whole);
      paintFine(fine.data, { theme: curTheme, t, slices: slicesOnly, noMelt: true });
      stampCodex(t, dark);
      for (const target of live) {
        const out = target.image.data;
        const row = target.w * hi * 4;
        for (let j = 0; j < target.h * hi; j++) {
          const from = ((target.y * hi + j) * SW + target.x * hi) * 4;
          out.set(fine.data.subarray(from, from + row), j * row);
        }
        target.ctx.putImageData(target.image, 0, 0);
      }
      next = now + Math.max(100, (performance.now() - before) * 4);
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

    let seen: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      seen = new IntersectionObserver(
        (entries) => {
          let arrived = false;
          for (const entry of entries) {
            const t = targets.find((item) => item.canvas === entry.target);
            if (!t) continue;
            arrived = arrived || (entry.isIntersecting && !t.onScreen);
            t.onScreen = entry.isIntersecting;
          }
          if (arrived && reduce.matches) draw();
        },
        { rootMargin: "160px" },
      );
      for (const t of targets) seen.observe(t.canvas);
    }

    const onVis = () => run();
    const onMq = () => draw();
    document.addEventListener("visibilitychange", onVis);
    reduce.addEventListener("change", onVis);
    mqWide.addEventListener("change", onMq);

    loadCodexPet().then((loaded) => {
      if (!alive || !loaded) return;
      pet = loaded;
      draw();
    });

    run();

    const idleTimer = window.setTimeout(() => {
      const idle =
        (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback ||
        ((fn: () => void) => window.setTimeout(fn, 150));
      idle(() => {
        if (!alive) return;
        const other = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        const wide = mqWide.matches;
        prebuild({ theme: other, slices: !wide, noMelt: true });
      });
    }, 450);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      seen?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener("change", onVis);
      mqWide.removeEventListener("change", onMq);
    };
  }, [theme]);

  return (
    <section className="counter wrap" id="menu" aria-labelledby="menu-h">
      <h2 className="vh" id="menu-h">
        The menu: pick what suits you best. Content and Resources on your own, The Fermentary and Complete Bakes with me.
      </h2>
      <div className="stage" id="stage" ref={stageRef}>
        <canvas
          className="room"
          data-crop="24,0,504,304"
          width={1008}
          height={608}
          role="img"
          aria-label="A pixel illustration of a small craft bakery seen from the door, built around its centre line. The counter is an old bakery glass case with an oak top, a glass front divided into bays by slim wooden bars and a panelled wooden base with a slim centre section. Behind the glass, from the left: an open notebook and a camera; a leather folder of guides; a sourdough starter with a slice of bread on a plate and a coffee; a small server wired to a little bread oven. Short glass shelves at the sides of each bay hold smaller things. A chalkboard menu stands on the middle of the oak top and Gustav works at his laptop just right of it, his own coffee cup beside him. A desk lamp, the Codex and Claude companions and an old till stand along the top. Three pendant lamps hang at the same height, one wide arched window lets slanting light in on the left beside a wall shelf, one framed print of a table and chairs hangs above Gustav and a brick oven with a live fire glows on the right. Under each bay a dark name plate carries the offer's title and sits on its paper menu card in the base."
        />
        <p
          className="board"
          aria-hidden="true"
          style={{ left: "44.444%", top: "23.684%", width: "11.111%", height: "13.816%" }}
        >
          <span className="b-k">The menu</span>
          <span className="b-t">
            <span>Pick what</span> <span>suits you best</span>
          </span>
          <span className="b-w">
            <span className="b-l">
              <i>←</i> on your own
            </span>
            <span className="b-r">
              with me <i>→</i>
            </span>
          </span>
          <span className="b-n">
            <span>
              <i>01 · 02</i> on your own
            </span>
            <span>
              <i>03 · 04</i> with me
            </span>
          </span>
        </p>

        <ol className="bays">
          {BAYS.map((bay) => {
            const bayStyle = {
              left: bay.left,
              top: "60.197%",
              width: "21.429%",
              height: "33.553%",
              "--ph": "13.725%",
              "--lx": "-2.778%",
              "--lw": "105.556%",
              "--ly": "-55.882%",
              "--lh": "159.804%",
              "--gy": "-52.941%",
            } as CSSProperties;

            const inner = (
              <>
                <div className="shot" style={{ "--cw": 118, "--ch": 180 } as CSSProperties}>
                  <canvas className="slice" data-crop={bay.crop} width={236} height={360} aria-hidden="true" />
                </div>
                <h3 className="label">{bay.title}</h3>
                <div className="card">
                  <p className="card-meta">
                    <b>{bay.n}</b>
                    <span>{bay.kicker}</span>
                  </p>
                  <p className="card-desc">{bay.description}</p>
                  <p className="card-cta">
                    <span>{bay.cta}</span>
                    <Chevron />
                    {bay.external && <span className="vh"> (opens in a new tab)</span>}
                  </p>
                </div>
              </>
            );

            return (
              <li className="bay" key={bay.n} style={bayStyle}>
                {bay.external ? (
                  <a className="offer" href={bay.href} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : bay.href === "/fermentary" ? (
                  <Link className="offer" to="/fermentary">
                    {inner}
                  </Link>
                ) : (
                  <a className="offer" href={bay.href} id={"id" in bay ? bay.id : undefined}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
