import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const isReview = process.argv.includes("--review");
const distUrl = new URL(isReview ? "../output/family-preview/" : "../dist/", import.meta.url);
const indexPath = fileURLToPath(new URL("index.html", distUrl));
const notFoundPath = fileURLToPath(new URL("404.html", distUrl));
const noJekyllPath = fileURLToPath(new URL(".nojekyll", distUrl));
const origin = "https://onlinesourdough.com";
const pages = [
  {
    directory: "",
    title: "Build what your business needs for AI | onlinesourdough",
    description: "For founders and small teams. Put your data and context in one place you own, ready to put to work.",
    lastmod: "2026-12-11",
    body: `<section><h1>Build what your business needs for AI</h1><p>For founders and small teams. Put your data and context in one place you own, ready to put to work.</p><h2>Stop starting from zero. Own the starter.</h2><p>The Onlinesourdough Method is how you build your AI Operating Model and avoid context rot.</p><nav aria-label="Explore onlinesourdough"><ul><li><a href="https://www.youtube.com/@gustavonline">Explore Content</a></li><li><a href="https://resources.onlinesourdough.com/">Explore Resources</a></li><li><a href="/fermentary/">Explore The Fermentary</a></li><li><a href="/about/">About the method</a></li><li><a href="/newsletter/">Newsletter</a></li></ul></nav></section>`,
  },
  {
    directory: "fermentary/brochure",
    title: "Get the Fermentary brochure | onlinesourdough",
    description: "Ongoing 1:1 sessions to build your AI Operating Model. Get the Fermentary brochure with our approach, session levels, pricing and terms.",
    url: `${origin}/fermentary/brochure/`,
    noindex: true,
    body: `<section><h1>Get the Fermentary brochure</h1><p>Ongoing 1:1 sessions to build your AI Operating Model. Get the brochure with our approach, session levels, pricing and terms.</p><p><a href="/fermentary/">Read the full Fermentary overview</a> or return to <a href="/">onlinesourdough</a>.</p></section>`,
  },
  {
    directory: "fermentary/details",
    title: "Get the Fermentary brochure | onlinesourdough",
    description: "Ongoing 1:1 sessions to build your AI Operating Model. Get the Fermentary brochure with our approach, session levels, pricing and terms.",
    url: `${origin}/fermentary/brochure/`,
    noindex: true,
    body: `<section><h1>Get the Fermentary brochure</h1><p>Moved to <a href="/fermentary/brochure/">/fermentary/brochure/</a>.</p></section>`,
  },
  {
    directory: "fermentary",
    title: "The Fermentary | onlinesourdough",
    description: "Ongoing 1:1 sessions with Gustav for founders and small teams. Structure your data and context architecture so you, your team and your agents can work proactively from one operating model.",
    lastmod: "2026-12-11",
    url: `${origin}/fermentary/`,
    body: `<section><h1>Build your starter with me</h1><p>Bring a real piece of work you want to improve. In ongoing 1:1 sessions we build your AI Operating Model, structuring your data and context architecture so you, your team and your agents can work proactively from one place.</p><h2>Three steps, and then we keep going together</h2><ol><li>Map your business.</li><li>Build your architecture.</li><li>Keep it useful.</li></ol><p><a href="/fermentary/brochure/">Get the Fermentary brochure</a> · <a href="/about/">About the method</a></p></section>`,
  },
  {
    directory: "newsletter",
    title: "Newsletter | onlinesourdough",
    description: "Subscribe for learnings, links and notes from building a lean business, personally written by Gustav.",
    lastmod: "2026-12-11",
    url: `${origin}/newsletter/`,
    body: `<section><h1>Newsletter</h1><p>Subscribe. Learnings, links and notes from building a lean business, straight to your inbox.</p><p><a href="/">Explore onlinesourdough</a> · <a href="/about/">About the method</a></p></section>`,
  },
  {
    directory: "newsletter/thank-you",
    title: "Newsletter signup | onlinesourdough",
    description: "Your newsletter signup with onlinesourdough.",
    url: `${origin}/newsletter/thank-you/`,
    noindex: true,
    body: `<section><h1>You are on the list</h1><p>Return to <a href="/">onlinesourdough</a> or revisit <a href="/newsletter/">the newsletter page</a>.</p></section>`,
  },
  {
    directory: "about",
    title: "The Onlinesourdough Method | onlinesourdough",
    description: "The Onlinesourdough Method: one shared data and context architecture you own, where you, your team and your agents work from the same place.",
    lastmod: "2026-12-11",
    url: `${origin}/about/`,
    body: `<section><h1>The Onlinesourdough Method</h1><p>It is how you build your AI Operating Model and keep it alive: one shared data and context architecture you own, ready for you, your team and whichever models are best this year.</p><p>Start on your own with <a href="https://resources.onlinesourdough.com/">Resources</a>, or build your starter side by side with me in <a href="/fermentary/">The Fermentary</a>.</p></section>`,
  },
];

const indexHtml = await readFile(indexPath, "utf8");
for (const page of pages) {
  const path = page.directory;
  const url = page.url || `${origin}/${path ? `${path}/` : ""}`;
  const html = withPage(indexHtml, page, url);
  const directory = new URL(path ? `${path}/` : "", distUrl);
  if (path) await mkdir(fileURLToPath(directory), { recursive: true });
  await writeFile(new URL("index.html", directory), html);
}

const sitemapEntries = pages.filter((page) => !page.noindex).map((page) => {
  const path = page.directory ? `${page.directory}/` : "";
  return `  <url><loc>${origin}/${path}</loc><lastmod>${page.lastmod}</lastmod></url>`;
});
await writeFile(
  new URL("sitemap.xml", distUrl),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join("\n")}\n</urlset>\n`,
);
await writeFile(notFoundPath, notFoundHtml());
await writeFile(noJekyllPath, "");

function withPage(html, page, url) {
  let result = replaceRequired(html, /<title>.*?<\/title>/is, `<title>${escapeHtml(page.title)}</title>`, "<title>");
  result = replaceRequired(result, /<main id="seo-prerender"[^>]*>[\s\S]*?<\/main>/i, `<main id="seo-prerender" aria-label="Site content">${page.body}</main>`, "#seo-prerender");
  result = replaceMeta(result, "name", "description", page.description);
  result = replaceMeta(result, "property", "og:title", page.title);
  result = replaceMeta(result, "property", "og:description", page.description);
  result = replaceMeta(result, "property", "og:url", url);
  result = replaceMeta(result, "property", "og:site_name", "onlinesourdough");
  result = replaceMeta(result, "name", "twitter:title", page.title);
  result = replaceMeta(result, "name", "twitter:description", page.description);
  result = replaceOrInsert(result, /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, `<link rel="canonical" href="${escapeAttribute(url)}" />`, "canonical link");
  result = removeMeta(result, "name", "robots");
  if (page.noindex) result = insertBeforeHeadEnd(result, '<meta name="robots" content="noindex, follow">');
  result = result.replace(/<script\b(?=[^>]*\bid=["']seo-jsonld["'])[^>]*>[\s\S]*?<\/script>\s*/gi, () => "");
  return insertBeforeHeadEnd(result, `<script id="seo-jsonld" type="application/ld+json">${jsonLd(url, page)}</script>`);
}

function replaceMeta(html, attribute, name, content) {
  const key = escapeRegExp(name);
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>`, "gi");
  const tag = `<meta ${attribute}="${name}" content="${escapeAttribute(content)}" />`;
  return replaceOrInsert(html, pattern, tag, `meta ${attribute}=${name}`);
}

function removeMeta(html, attribute, name) {
  const key = escapeRegExp(name);
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>\\s*`, "gi");
  return html.replace(pattern, () => "");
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

function notFoundHtml() {
  return `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <meta name="robots" content="noindex, nofollow" />\n    <meta name="description" content="This page could not be found." />\n    <title>Page not found | onlinesourdough</title>\n  </head>\n  <body>\n    <main><h1>Page not found</h1><p>This page could not be found.</p><p><a href="/">Return to onlinesourdough</a></p></main>\n  </body>\n</html>\n`;
}

function jsonLd(url, page) {
  const personId = "https://gustavonline.com/#person";
  const organizationId = `${origin}/#organization`;
  const graph = [
    {
      "@type": "Person", "@id": personId, name: "Gustav Anderson",
      alternateName: ["gustavonline", "Gustav Online"], url: "https://gustavonline.com/",
      email: "hello@gustavonline.com", jobTitle: "Founder",
      sameAs: ["https://www.youtube.com/@gustavonline", "https://www.linkedin.com/in/gustavandersonn/", "https://x.com/gustavonline", "https://github.com/gustavonline"],
      worksFor: [{ "@id": organizationId }],
    },
    {
      "@type": "Organization", "@id": organizationId, name: "onlinesourdough",
      url: `${origin}/`, founder: { "@id": personId }, sameAs: ["https://github.com/onlinesourdough"],
    },
    { "@type": "WebSite", "@id": `${origin}/#website`, name: "onlinesourdough", url: `${origin}/`, inLanguage: "en", publisher: { "@id": organizationId } },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: "en", isPartOf: { "@id": `${origin}/#website` }, publisher: { "@id": organizationId } },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e");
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
