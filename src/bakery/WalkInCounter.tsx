import { useEffect, useRef } from "react";

import { siteData } from "../config/site-data";
import { size, hi, codex as spot } from "./scene-layout.mjs";
import { animateBakery } from "./animateBakery";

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
    while (
      i < str.length &&
      str.charCodeAt(i) >= 48 &&
      str.charCodeAt(i) <= 57
    ) {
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
          Object.entries(raw).map(([name, d]) => [
            name,
            { ground: d.ground, frames: d.frames.map(decodeRLE) },
          ]),
        );
        return cachedPet;
      })
      .catch(() => null);
  }
  return petPromise;
}

function codexAt(t: number) {
  const idle = () => ({
    set: "idle",
    f: t === 0 ? 0 : BLINK.findIndex((end) => (t % 6.6) / 6.6 < end),
    dx: 0,
  });
  const c = t % 26;
  if (t === 0 || c < 7) return idle();
  if (c < 7 + STRIDE) {
    const u = (c - 7) / STRIDE;
    return {
      set: "right",
      f: Math.floor(u * 8) % 8,
      dx: Math.round(u * spot.walk * hi),
    };
  }
  if (c < 18) {
    return {
      set: "work",
      f: Math.floor((((c - 7 - STRIDE) % 1.64) / 1.64) * 6) % 6,
      dx: spot.walk * hi,
    };
  }
  if (c < 18 + STRIDE) {
    const u = (c - 18) / STRIDE;
    return {
      set: "left",
      f: Math.floor(u * 8) % 8,
      dx: Math.round((1 - u) * spot.walk * hi),
    };
  }
  return idle();
}

const BAYS = [
  {
    num: "01",
    title: "Videos",
    mode: "Watch me figure it out",
    description: "See what I am building, what works and what went wrong.",
    cta: "Watch on YouTube",
    compact: "YouTube",
    href: "https://www.youtube.com/@gustavonline",
    primary: false,
  },
  {
    num: "02",
    title: siteData.offers[1].title,
    mode: "Do it yourself",
    description: "Build your own starter, step by step. Free guides and setups.",
    cta: "Start free",
    compact: "Start free",
    href: siteData.offers[1].href,
    primary: false,
  },
  {
    num: "03",
    title: "The Fermentary",
    mode: "Build it with me",
    description: "Bring one messy workflow. We work through it together, 1:1.",
    cta: "Work with me",
    compact: "Work with me",
    href: "/fermentary/",
    primary: true,
  },
  {
    num: "04",
    title: "Complete Bakes",
    mode: "Have me build it",
    description: "Tell me what you need. A badly drawn sketch is a perfectly good brief.",
    cta: "Describe a project",
    compact: "Start a project",
    href: siteData.offers[3].href,
    id: "complete-bakes",
    primary: false,
  },
] as const;

export function WalkInCounter({
  theme,
  prep = false,
  inline = false,
}: {
  theme: "light" | "dark";
  prep?: boolean;
  inline?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ImageData === "undefined") return;

    const SW = size.w * hi;
    const canvases = Array.from(
      stage.querySelectorAll<HTMLCanvasElement>("canvas[data-crop]"),
    );
    const targets = canvases
      .map((canvas) => {
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;
        const [x, y, w, h] = (canvas.dataset.crop || "0,0,1,1")
          .split(",")
          .map(Number);
        return {
          canvas,
          ctx,
          x,
          y,
          w,
          h,
          image: new ImageData(w * hi, h * hi),
        };
      })
      .filter((t): t is NonNullable<typeof t> => t !== null);

    let pet: PetData | null = cachedPet;
    function stampCodex(d: Uint8ClampedArray, t: number, dark: boolean) {
      if (!pet) return;
      const at = codexAt(t);
      const { frames, ground } = pet[at.set];
      const cells = frames[at.f];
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

    const animation = animateBakery(
      canvases,
      theme,
      (pixels, time, visible) => {
        stampCodex(pixels, time, theme === "dark");
        for (const target of targets) {
          if (!visible.has(target.canvas)) continue;
          const out = target.image.data;
          const row = target.w * hi * 4;
          for (let j = 0; j < target.h * hi; j++) {
            const from = ((target.y * hi + j) * SW + target.x * hi) * 4;
            out.set(pixels.subarray(from, from + row), j * row);
          }
          target.ctx.putImageData(target.image, 0, 0);
        }
      },
    );

    if (!pet)
      void loadCodexPet().then((loaded) => {
        pet = loaded;
        animation.refresh();
      });
    return () => animation.stop();
  }, [theme, prep]);

  if (prep)
    return (
      <figure
        className="storyboard"
        aria-label="Gustav reads a note at his desk, types it in and checks the plan his AI agent Loom prepares before approving it."
      >
        <div ref={stageRef} className="workbench" aria-hidden="true">
          <canvas
            key={theme}
            className="prep"
            data-crop="24,0,504,180"
            width={1008}
            height={360}
          />
        </div>
      </figure>
    );

  const isSunday =
    typeof window !== "undefined" && new Date().getDay() === 0;

  return (
    <section className="counter wrap" id="menu" aria-labelledby="menu-h">
      <h2 className="vh" id="menu-h">
        How we can work together
      </h2>
      <div className="stage" ref={stageRef}>
        <div className="storefront" aria-hidden="true">
          <canvas
            key={theme}
            className="room"
            data-crop="24,0,504,282"
            width={1008}
            height={564}
          />
          <p
            className="board"
            style={{
              top: "auto",
              bottom: "var(--board-bottom,13.095238095238095cqw)",
              height: "var(--board-height,8.333333333333334cqw)",
            }}
          >
            <strong className="wide-sign" style={{ fontWeight: "inherit" }}>
              {isSunday ? "Outside" : "Welcome"}
            </strong>
            <span
              className="mobile-sign"
              style={{ display: "var(--sign-display, none)" }}
            >
              On your own
              <br />
              <b>or with me</b>
            </span>
            <span>{isSunday ? "Screen-free Sunday" : "← On your own"}</span>
            <span>{isSunday ? "Have a look around" : "With me →"}</span>
          </p>
        </div>
        <ul className="bays">
          {BAYS.map((bay, i) => {
            const x = [80, 183, 324, 430][i];
            const y = 282 - 47;
            const inner = (
              <>
                <canvas
                  className="case-detail"
                  aria-hidden="true"
                  width={88}
                  height={88}
                  data-crop={[x, y, 44, 44].join(",")}
                  style={{
                    display: "var(--detail-display, none)",
                    backgroundPosition:
                      ((x - 24) / (504 - 44)) * 100 +
                      "% " +
                      (y / (282 - 44)) * 100 +
                      "%",
                  }}
                />
                <span className="ticket-num" aria-hidden="true">
                  NO. {bay.num}
                </span>
                <span className="menu-mode">{bay.mode}</span>
                <h3>{bay.title}</h3>
                <p>{bay.description}</p>
                <span
                  className={
                    bay.primary ? "menu-action is-primary" : "menu-action"
                  }
                >
                  <span className="wide-action">{bay.cta}</span>
                  <span className="short-action">{bay.compact}</span>
                </span>
              </>
            );
            return (
              <li
                key={bay.href}
                id={"id" in bay ? bay.id : undefined}
                className={bay.primary ? "is-featured-bay" : undefined}
              >
                <a className="offer" href={bay.href}>
                  {inner}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export { INK, codexAt };
