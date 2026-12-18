// Optional authoring tool. The PNGs are committed, so CI and the site need no browser.
import { createRequire } from "node:module";
import { readFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { runnerImport } from "vite";

const { chromium } = createRequire(import.meta.url)("playwright");
const { module: { BouleMark } } = await runnerImport("./src/bakery/BakeryIcons.tsx");
const mark = renderToStaticMarkup(createElement(BouleMark));
const out = new URL("../public/assets/share/", import.meta.url);
await mkdir(out, { recursive: true });

const cards = [
  ["home", "My business runs<br>on a <em>sourdough<br>starter.</em>", "complete-bake-lofi-v3-transparent", "onlinesourdough.com"],
  ["method", "Why<br><em>sourdough?</em>", "inner-circle-lofi-v3-transparent", "The Onlinesourdough Method"],
  ["fermentary", "The<br>Fermentary <em>1:1</em>", "fermentary-table-icon-v4", "Build your Business Operating Model"],
  ["brochure", "The Fermentary<br><em>brochure</em>", "resources-lofi-v3-transparent", "Sessions, pricing and terms"],
  ["newsletter", "Notes from<br><em>Gustav</em>", "content-lofi-v3-transparent", "The onlinesourdough newsletter"],
];

async function embedded(path, mime) {
  const bytes = await readFile(new URL("../public/assets/" + path, import.meta.url));
  return "data:" + mime + ";base64," + bytes.toString("base64");
}

const sans = await embedded("fonts/geist-sans-variable.woff2", "font/woff2");
const pixel = await embedded("fonts/geist-pixel-square.woff2", "font/woff2");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [key, title, artwork, caption] of cards) {
    const src = await embedded(artwork + ".png", "image/png");
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
      @font-face{font-family:Geist;src:url(${sans});font-weight:100 900}
      @font-face{font-family:Pixel;src:url(${pixel})}
      body{margin:0;background:#f8f2e8;color:#2b1b12}
      header,footer,h1{position:absolute;left:72px;margin:0}
      header{top:66px;display:flex;align-items:center;gap:15px;font:34px Pixel}
      svg{fill:currentColor;width:60px;height:42px}
      h1{top:50%;transform:translateY(-50%);font:560 ${key === "home" ? 71 : 85}px/1.04 Geist;letter-spacing:-.06em;white-space:nowrap}
      em{font:400 1em/1 Pixel;color:#985020;letter-spacing:-.04em}
      footer{bottom:65px;font:480 30px Geist;letter-spacing:-.035em;color:#674c3c}
      img{position:absolute;width:480px;height:485px;object-fit:contain;right:36px;top:72px;image-rendering:pixelated}
    </style><header>${mark}onlinesourdough</header><h1>${title}</h1><footer>${caption}</footer><img src="${src}" alt="">`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.images[0].decode();
      if ([...document.fonts].some(font => font.status !== "loaded")) throw Error("Font unavailable");
      if (document.querySelector("h1").getBoundingClientRect().right > 714) throw Error("Headline too wide");
    });
    await page.screenshot({ path: fileURLToPath(new URL(key + ".png", out)) });
  }
} finally {
  await browser.close();
}
