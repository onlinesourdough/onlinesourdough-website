import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const distUrl = new URL("../dist/", import.meta.url);
const expectedFiles = [
  "index.html",
  "about/index.html",
  "fermentary/index.html",
  "fermentary/brochure/index.html",
  "fermentary/details/index.html",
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
  "assets/gustav-orange-2x.webp",
  "assets/brand/gustav-g.svg",
  "assets/brand/gustav-g-dark.svg",
  "assets/bakery/codex.json",
  "assets/bakery/table-vignette-light.png",
  "assets/bakery/table-vignette-dark.png",
  "assets/bakery/step-01-light.png",
  "assets/bakery/step-01-dark.png",
  "assets/bakery/step-02-light.png",
  "assets/bakery/step-02-dark.png",
  "assets/bakery/step-03-light.png",
  "assets/bakery/step-03-dark.png",
  "assets/fermentary-notion-icon.png",
  "assets/fermentary-notion-cover.png",
  "assets/fonts/geist-sans-variable.woff2",
  "assets/fonts/geist-mono-variable.woff2",
  "assets/fonts/geist-pixel-square.woff2",
  "assets/fonts/LICENSE.txt",
];

await Promise.all(expectedFiles.map((path) => access(fileURLToPath(new URL(path, distUrl)))));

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
