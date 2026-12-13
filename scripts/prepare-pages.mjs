import { runnerImport } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const isReview = process.argv.includes("--review");
const distUrl = new URL(isReview ? "../output/family-preview/" : "../dist/", import.meta.url);
const indexPath = fileURLToPath(new URL("index.html", distUrl));
const notFoundPath = fileURLToPath(new URL("404.html", distUrl));
const noJekyllPath = fileURLToPath(new URL(".nojekyll", distUrl));
const { module: { pageMetadata } } = await runnerImport("./src/config/page-metadata.ts");
const pages = [
  {
    ...pageMetadata("home"),
    body: `<section><h1>Build what your business needs for AI</h1><p>I help founders and small teams use their data and context to build software, automate workflows and delegate work to AI agents.</p><h2>AI needs to know how your business works.</h2><p>When you hire someone, you show them where to find the numbers, which ones to trust and when to ask you before acting. An AI agent needs that context too.</p><p>With <strong>The Onlinesourdough Method</strong>, you connect that knowledge to your data. The result is an AI Operating Model you own. The same rules can guide an internal tool you build today and an agent you bring in next month.</p><nav aria-label="Explore onlinesourdough"><ul><li><a href="https://www.youtube.com/@gustavonline">Videos on YouTube</a></li><li><a href="https://resources.onlinesourdough.com/">Browse Resources</a></li><li><a href="/fermentary/">The Fermentary 1:1</a></li><li><a href="https://gustavanderson.notion.site/4336d2e17f5681cca91efe05ff16540b?pvs=105">Complete Bakes</a></li><li><a href="/about/">About the method</a></li><li><a href="/newsletter/">Newsletter</a></li></ul></nav></section>`,
  },
  {
    ...pageMetadata("brochure"),
    body: `<section><h1>Get the Fermentary brochure</h1><p>Ongoing 1:1 sessions to build your AI Operating Model. Get the brochure with our approach, session levels, pricing and terms.</p><p><a href="/fermentary/">Read the full Fermentary overview</a> or return to <a href="/">onlinesourdough</a>.</p></section>`,
  },
  {
    ...pageMetadata("fermentary"),
    body: `<section><h1>The Fermentary 1:1</h1><p>Bring a tool you want to build, a workflow you want to automate or a job you want to hand over to an AI agent. We will build it together.</p><h2>What would you build if AI knew your business?</h2>
      <p>An automation can update the schedule. An agent can read the project notes, work out who is affected and draft a revised plan for you to approve.</p>
      <h2>How we build together</h2>
      <ol>
        <li>Map your business. We find where your data and context live across your tools and see what is missing.</li>
        <li>Build your architecture. We connect your tools, decide what agents can access and test the setup on a real task.</li>
        <li>Keep it useful. Try the setup between sessions. We decide what to change and record the reason for the next person who uses it.</li>
      </ol>
      <p><a href="https://resources.onlinesourdough.com/architecture/">See the full architecture</a></p><p><a href="/fermentary/brochure/">Get the Fermentary brochure</a> · <a href="/about/">About the method</a></p></section>`,
  },
  {
    ...pageMetadata("newsletter"),
    body: `<section><h1>Newsletter</h1><p>I write about the tools I build, the decisions behind them and what happens when I use them in my business.</p><p>Personally written by <a href="https://gustavonline.com/">Gustav</a>. Unsubscribe anytime.</p><p><a href="/">Explore onlinesourdough</a> · <a href="/about/">About the method</a></p></section>`,
  },
  {
    ...pageMetadata("thanks"),
    body: `<section><h1>Newsletter signup</h1><p>Return to <a href="/">onlinesourdough</a> or revisit <a href="/newsletter/">the newsletter page</a>.</p></section>`,
  },
  {
    ...pageMetadata("about"),
    body: `<section><h1>Why sourdough?</h1>
      <p>I am Gustav. I help founders and small teams build software and AI agents around the way their business works.</p>
      <p>My starter is what I keep from one project for the next. When I change an offer, for example, I save the new terms and why I changed them. The next time I draft a proposal, I have both.</p>
      <h2>The Onlinesourdough Method</h2>
      <p>Start with one task. Find the information you rely on, write down the decisions behind it and check what AI produces against your own work.</p>
      <p>My invoicing software holds the numbers. I keep the rules for when to send a reminder and when to call someone myself. I can use those rules to automate reminders or delegate follow-ups to an agent.</p>
      <p><a href="https://resources.onlinesourdough.com/the-method/">Try the method</a> or work with me in <a href="/fermentary/">The Fermentary</a>.</p></section>`,
  },
];
// The old details URL remains accessible with the same canonical and noindex as the brochure.
const brochure = pages.find(page => page.url.endsWith("/fermentary/brochure/"));
const indexHtml = await readFile(indexPath, "utf8");
for (const page of [...pages, { ...brochure, alias: "/fermentary/details/" }]) {
  const path = page.alias ?? new URL(page.url).pathname;
  const directory = new URL("." + path, distUrl);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), withPage(indexHtml, page));
}

const sitemapEntries = pages.filter(page => !page.noindex).map(page => `  <url><loc>${page.url}</loc></url>`);
await writeFile(
  new URL("sitemap.xml", distUrl),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join("\n")}\n</urlset>\n`,
);
await writeFile(notFoundPath, notFoundHtml(indexHtml));
await writeFile(noJekyllPath, "");

function withPage(html, page) {
  let result = replaceRequired(html, /<title>.*?<\/title>/is, `<title>${escapeHtml(page.title)}</title>`, "<title>");
  result = replaceRequired(result, /<main id="seo-prerender"[^>]*>[\s\S]*?<\/main>/i, `<main id="seo-prerender" aria-label="Site content">${page.body}</main>`, "#seo-prerender");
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
