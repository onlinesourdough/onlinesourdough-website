import { createServer } from "vite";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { contextFiles } from "./llms.mjs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const isReview = process.argv.includes("--review");
const distUrl = new URL(isReview ? "../output/family-preview/" : "../dist/", import.meta.url);
const indexPath = fileURLToPath(new URL("index.html", distUrl));
const notFoundPath = fileURLToPath(new URL("404.html", distUrl));
const noJekyllPath = fileURLToPath(new URL(".nojekyll", distUrl));
const indexHtml = await readFile(indexPath, "utf8");
const server = await createServer({
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  define: { "import.meta.env.VITE_REVIEW_PREVIEW": JSON.stringify(String(isReview)) },
});
const pages = [];
try {
  const { router } = await server.ssrLoadModule("/src/router.tsx");
  const { pageMetadata } = await server.ssrLoadModule("/src/config/page-metadata.ts");
  const { resourcesOrigin } = await server.ssrLoadModule("/src/family/preview.ts");
  const routes = [
    "home",
    "brochure",
    "fermentary",
    "stories",
    "newsletter",
    "thanks",
    "about",
  ];
  for (const key of routes) {
    const page = pageMetadata(key);
    const path = new URL(page.url).pathname;
    // The router matches slashless paths. GitHub Pages serves their directory URLs.
    const history = createMemoryHistory({ initialEntries: [path.slice(0, -1) || "/"] });
    router.update({ history });
    await router.load();
    if (router.state.statusCode !== 200) throw new Error("Failed to render " + path);
    const body = renderToStaticMarkup(createElement(RouterProvider, { router }));
    const html = withPage(indexHtml, { ...page, body });
    pages.push({ ...page, key, body });
    await writePage(path, html);
    // The retired details URL keeps the brochure canonical and noindex.
    if (key === "brochure") await writePage("/fermentary/details/", html);
  }
  const files = contextFiles(pages, resourcesOrigin);
  for (const [file, content] of Object.entries(files)) {
    await writeFile(new URL(file, distUrl), content);
    if (!isReview) await writeFile(new URL("../public/" + file, import.meta.url), content);
  }
} finally {
  await server.close();
}

async function writePage(path, html) {
  const directory = new URL("." + path, distUrl);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), html);
}

const sitemapEntries = pages.filter(page => !page.noindex).map(page => `  <url><loc>${page.url}</loc><lastmod>2026-12-22</lastmod></url>`);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join("\n")}\n</urlset>\n`;
await writeFile(new URL("sitemap.xml", distUrl), sitemapXml);
if (!isReview) await writeFile(new URL("../public/sitemap.xml", import.meta.url), sitemapXml);
await writeFile(notFoundPath, notFoundHtml(indexHtml));
await writeFile(noJekyllPath, "");

function withPage(html, page) {
  let result = replaceRequired(html, /<title>.*?<\/title>/is, `<title>${escapeHtml(page.title)}</title>`, "<title>");
  result = replaceRequired(result, /<div id="seo-prerender">[\s\S]*?<\/div>/i, `<div id="seo-prerender">${page.body}</div>`, "#seo-prerender");
  for (const [name, content] of Object.entries(page.names)) result = replaceMeta(result, "name", name, content);
  for (const [property, content] of Object.entries(page.properties)) result = replaceMeta(result, "property", property, content);
  result = replaceOrInsert(result, /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, `<link rel="canonical" href="${escapeAttribute(page.url)}" />`, "canonical link");
  result = result.replace(/<script\b(?=[^>]*\bid=["']seo-jsonld["'])[^>]*>[\s\S]*?<\/script>\s*/gi, () => "");
  return insertBeforeHeadEnd(result, `<script id="seo-jsonld" type="application/ld+json">${page.jsonLd}</script>`);
}

function replaceMeta(html, attribute, name, content) {
  const key = escapeRegExp(name);
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>`, "gi");
  const tag = `<meta ${attribute}="${name}" content="${escapeAttribute(content)}" />`;
  return replaceOrInsert(html, pattern, tag, `meta ${attribute}=${name}`);
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Could not find ${label} in the HTML shell.`);
  return html.replace(pattern, () => replacement);
}

function replaceOrInsert(html, pattern, replacement, label) {
  let replaced = false;
  const result = html.replace(pattern, () => {
    if (replaced) return "";
    replaced = true;
    return replacement;
  });
  if (replaced) return result;
  return insertBeforeHeadEnd(html, replacement, label);
}

function insertBeforeHeadEnd(html, value, label = "head element") {
  if (!/<\/head>/i.test(html)) throw new Error(`Could not find </head> to insert ${label}.`);
  return html.replace(/<\/head>/i, () => `${value}\n</head>`);
}

function notFoundHtml(shell) {
  const icons = shell.match(/<link rel="(?:apple-touch-)?icon"[^>]*>/g)?.join("\n");
  if (!icons) throw new Error("Missing site icons");
  return `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <meta name="robots" content="noindex, nofollow" />\n    <meta name="description" content="This page could not be found." />\n    ${icons}\n<title>Page not found | onlinesourdough</title>\n  </head>\n  <body>\n    <main><h1>Page not found</h1><p>This page could not be found.</p><p><a href="/">Return to onlinesourdough</a></p></main>\n  </body>\n</html>\n`;
}

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
