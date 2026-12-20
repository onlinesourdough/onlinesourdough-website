import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { parse } from "parse5";
import { retiredCopy, retiredProse } from "../src/config/public-copy.js";

const distUrl = new URL("../dist/", import.meta.url);
const expectedFiles = [
  "index.html",
  "llms.txt",
  "llms-full.txt",
  "about/index.html",
  "fermentary/index.html",
  "fermentary/brochure/index.html",
  "fermentary/details/index.html",
  "stories/index.html",
  "newsletter/index.html",
  "newsletter/thank-you/index.html",
  "404.html",
  ".nojekyll",
  "CNAME",
  "favicon.ico",
  "favicon.svg",
  "favicon-32.png",
  "apple-touch-icon.png",
  "assets/onlinesourdough-mark-large-pixel-v3.svg",
  "assets/gustav-natural-480.webp", "assets/gustav-natural-192.webp",
  "assets/letters/sourdough-pots.webp",
  "assets/letters/sourdough-loaf.jpg",
  "assets/prep-light.webp", "assets/prep-dark.webp",
  "assets/counter-light.webp", "assets/counter-dark.webp",
  "assets/brand/gustav-g.svg",
  "assets/brand/gustav-g-dark.svg",
  "assets/bakery/codex.json",
  "assets/bakery/notebook.png", "assets/bakery/loom.png", "assets/bakery/laptop.png",
  "assets/bakery/levain.png", "assets/bakery/personal-model.png",
  "assets/bakery/table-vignette-light.png",
  "assets/bakery/table-vignette-dark.png",
  "assets/bakery/step-01-light.png",
  "assets/bakery/step-01-dark.png",
  "assets/bakery/architecture-room-light.png",
  "assets/bakery/architecture-room-dark.png",
  "assets/bakery/step-03-light.png",
  "assets/bakery/step-03-dark.png",
  "assets/workbench/map-light.png",
  "assets/workbench/map-dark.png",
  "assets/workbench/loop-light.png",
  "assets/workbench/loop-dark.png",
  "assets/fermentary-notion-icon.png",
  "assets/fermentary-notion-cover.png",
  "assets/fonts/geist-sans-variable.woff2",
  "assets/fonts/geist-mono-variable.woff2",
  "assets/fonts/geist-pixel-square.woff2",
  "assets/fonts/LICENSE.txt",
];

await Promise.all(expectedFiles.map((path) => access(fileURLToPath(new URL(path, distUrl)))));

const offer = JSON.parse(await readFile(new URL("../src/config/fermentary-offer.json", import.meta.url), "utf8"));
const prerender = new Map();
const approvedCitations = /Inspired by Notion’s \[?A New Shape for Work\]?(?:\([^)]+\))? and \[?Talk Notion Ep\. 31\]?(?:\([^)]+\))?(?:, grounded in TOGAF Business Architecture)?\./g;
for (const file of await readdir(distUrl, { recursive: true })) {
  if (!file.endsWith(".html") && !["llms.txt", "llms-full.txt"].includes(file)) continue;
  const raw = await readFile(new URL(file, distUrl), "utf8");
  assert.ok(raw.trim(), file + " is empty");
  assert.doesNotMatch(raw, retiredCopy, file + " contains retired copy or links");
  if (file.endsWith(".txt")) {
    assert.equal(raw, await readFile(new URL("../public/" + file, import.meta.url), "utf8"));
    assert.doesNotMatch(raw.replace(approvedCitations, "").replace(/\]\([^)]+\)/g, "]"), retiredProse);
    continue;
  }
  const doc = parse(raw);
  const prose = textContent(doc);
  assert.doesNotMatch(prose, retiredCopy, file + " contains retired copy");
  assert.doesNotMatch(prose.replace(approvedCitations, ""), retiredProse, file + " contains retired prose");
  if (file === "index.html" || file === "fermentary/index.html") {
    const root = findId(doc, "seo-prerender");
    assert.ok(root, file + " lacks #seo-prerender");
    const main = findId(root, "main");
    assert.ok(main, file + " lacks prerendered page content");
    prerender.set(file, textContent(main));
  }
}

function findId(node, id) {
  if (node.attrs?.some(attr => attr.name === "id" && attr.value === id)) return node;
  for (const child of node.childNodes ?? []) {
    const match = findId(child, id);
    if (match) return match;
  }
}

function textContent(node) {
  if (node.nodeName === "#text") return node.value;
  if (["style", "script"].includes(node.tagName)) return "";
  return (node.childNodes ?? []).map(textContent).join("");
}

const full = await readFile(new URL("llms-full.txt", distUrl), "utf8");
for (const text of [
  "My business runs on a sourdough starter.",
  "Not the bread kind.",
  "An online starter for how my business actually works.",
  "Starters",
  "Exactly what a sourdough starter is",
]) {
  assertIncludes(prerender.get("index.html"), text);
  assertIncludes(full, text);
}
for (const text of [
  "Included with every plan", "Early access", "Under development", "OSM Plugin", "OSM MCP server setup", "Starters", "Questions before you start",
  ...offer.tiers.flatMap(tier => [tier.label, tier.summary, tier.usd, tier.dkk]),
  ...offer.practicalTerms.map(term => term.detail),
  ...offer.faqs.flatMap(faq => [faq.question, faq.answer]),
]) {
  assertIncludes(prerender.get("fermentary/index.html"), text);
  assertIncludes(full, text);
}

const [indexHtml, aboutHtml, sitemap, cname] = await Promise.all([
  readFile(new URL("index.html", distUrl), "utf8"),
  readFile(new URL("about/index.html", distUrl), "utf8"),
  readFile(new URL("sitemap.xml", distUrl), "utf8"),
  readFile(new URL("CNAME", distUrl), "utf8"),
]);

assertIncludes(indexHtml, '<link rel="canonical" href="https://onlinesourdough.com/"');
for (const file of expectedFiles.filter((file) => file.endsWith(".html"))) {
  const html = await readFile(new URL(file, distUrl), "utf8");
  for (const icon of ["favicon.svg", "favicon-32.png", "apple-touch-icon.png"]) {
    assertIncludes(html, `href="/${icon}?`);
  }
}
assertIncludes(aboutHtml, '<link rel="canonical" href="https://onlinesourdough.com/about/"');
assertIncludes(aboutHtml, "<title>The Onlinesourdough Method | onlinesourdough</title>");
assertExcludes(sitemap, "https://onlinesourdough.com/agent-work-review/");
assertExcludes(sitemap, "https://onlinesourdough.com/agent-work-review.md");
for (const path of ["agent-work-review/index.html", "agent-work-review.md"]) {
  const exists = await access(new URL(path, distUrl)).then(() => true, () => false);
  if (exists) throw new Error(`Retired artifact is still published: ${path}`);
}

if (indexHtml.includes("/src/main.tsx")) {
  throw new Error("Production HTML still references the Vite source entrypoint.");
}

if (cname.trim() !== "onlinesourdough.com") {
  throw new Error(`Unexpected CNAME: ${JSON.stringify(cname.trim())}`);
}

const fermentaryHtml = await readFile(new URL("fermentary/index.html", distUrl), "utf8");
assertIncludes(fermentaryHtml, '<link rel="canonical" href="https://onlinesourdough.com/fermentary/"');
assertIncludes(fermentaryHtml, "<title>The Fermentary | onlinesourdough</title>");
assertExcludes(fermentaryHtml, "noindex");

// Social clients read the original response and do not wait for React.
const publicUrls = new Set();
const images = new Set();
const routes = [
  ["", "home"], ["about/", "method"], ["fermentary/", "fermentary"],
  ["stories/", "fermentary"],
  ["newsletter/", "newsletter"], ["newsletter/thank-you/", "newsletter", true],
  ["fermentary/brochure/", "brochure", true], ["fermentary/details/", "brochure", true],
];
for (const [path, card, privatePage] of routes) {
  const html = await readFile(new URL(path + "index.html", distUrl), "utf8");
  const url = "https://onlinesourdough.com/" + (path === "fermentary/details/" ? "fermentary/brochure/" : path);
  const image = "https://onlinesourdough.com/assets/share/" + card + ".png?v=20261218";
  if (!privatePage) publicUrls.add(url);
  const meta = (key) => {
    const tags = [...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)];
    const matches = tags.filter(tag => tag[1] === key);
    assert.equal(matches.length, 1, path + " " + key);
    return matches[0][2];
  };
  assert.equal(html.match(/<h1[ >]/g)?.length, 1);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1);
  assertIncludes(html, `<link rel="canonical" href="${url}"`);
  assert.equal(meta("robots"), privatePage ? "noindex, follow" : "index, follow, max-image-preview:large");
  assert.equal(meta("og:url"), url);
  assert.equal(meta("twitter:card"), "summary_large_image");
  assert.equal(meta("og:image"), image);
  assert.equal(meta("twitter:image"), image);
  assert.equal(meta("twitter:image:alt"), meta("og:image:alt"));
  assert.equal(meta("og:image:type"), "image/png");
  assert.equal(meta("og:image:width"), "1200");
  assert.equal(meta("og:image:height"), "630");
  assert.equal(meta("twitter:title"), meta("og:title"));
  assertIncludes(html, `<title>${meta("og:title")}</title>`);
  assert.equal(meta("twitter:description"), meta("description"));
  assert.equal(meta("og:description"), meta("description"));
  const png = await readFile(new URL("assets/share/" + card + ".png", distUrl));
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  images.add(png.toString("base64"));
  const scripts = [...html.matchAll(/<script id="seo-jsonld" type="application\/ld\+json">(.+?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  const graph = JSON.parse(scripts[0][1])["@graph"];
  const page = graph.find(node => node["@type"] === "WebPage");
  assert.equal(page.url, url);
  assert.equal(graph.find(node => node["@id"] === page.primaryImageOfPage["@id"]).url, image);
  assert.equal(graph.some(node => node["@type"] === "Service"), path === "fermentary/");
  assert.equal(graph.some(node => node["@type"] === "FAQPage"), path === "fermentary/");
  assertIncludes(html, 'rel="alternate" type="text/plain" href="/llms.txt"');
  if (path === "fermentary/") {
    assert.equal(graph.find(node => node["@type"] === "Service").offers.length, offer.tiers.length);
    assert.deepEqual(graph.find(node => node["@type"] === "FAQPage").mainEntity.map(q => q.name),
      offer.faqs.map(faq => faq.question));
  }
}
assert.equal(images.size, 5);
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]).sort(), [...publicUrls].sort());
assert.equal(sitemap, await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"));
assertIncludes(await readFile(new URL("robots.txt", distUrl), "utf8"), "Sitemap: https://onlinesourdough.com/sitemap.xml");
assertIncludes(await readFile(new URL("404.html", distUrl), "utf8"), "noindex, nofollow");
console.log("Verified social cards, structured data and indexing for 7 routes and the 404 page.");


console.log(`Verified ${expectedFiles.length} GitHub Pages build artifacts.`);

function assertIncludes(value, expected) {
  if (!value.includes(expected)) {
    throw new Error(`Build output did not include ${JSON.stringify(expected)}.`);
  }
}

function assertExcludes(value, unexpected) {
  if (value.includes(unexpected)) {
    throw new Error(`Build output unexpectedly included ${JSON.stringify(unexpected)}.`);
  }
}
