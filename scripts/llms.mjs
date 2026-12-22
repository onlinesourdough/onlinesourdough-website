import { parseFragment } from "parse5";

export function contextFiles(pages, library) {
  const home = pages.find(page => page.key === "home");
  const fermentary = pages.find(page => page.key === "fermentary");
  const person = JSON.parse(home.jsonLd)["@graph"].find(node => node["@type"] === "Person");
  const profiles = person.sameAs.map(url => `- [${new URL(url).hostname.replace(/^www\./, "")}](${url})`);
  const index = `# onlinesourdough

> ${home.names.description}

## Start here

- [onlinesourdough homepage](${home.url})
- [Founder stories](${home.url}stories/) – What Gustav has been building in his own business and with other founders in Denmark.
- [Starters](${library}/) and [The Onlinesourdough Method](${library}/the-method/)
- [The Fermentary](${fermentary.url}) – ${fermentary.names.description}
- [Monday newsletter](${home.url}#newsletter)
- [Full homepage and Fermentary text](${home.url}llms-full.txt)

## Tools

- [OSM-plugin](https://github.com/onlinesourdough/OSM-plugin)
- [OSM MCP server](https://mcp.onlinesourdough.com/mcp)

## [${person.name}](${person.url})

${profiles.join("\n")}
`;
  return {
    "llms.txt": index,
    "llms-full.txt": [home, fermentary].map(pageMarkdown).join("\n\n") + "\n",
  };
}

// Read the rendered main, including collapsed answers and every rotating line.
// Omit the repeated site chrome, artwork and mobile duplicates of desktop CTAs.
function pageMarkdown({ body, url }) {
  function render(node) {
    if (node.nodeName === "#text") return node.value;
    const tag = node.tagName;
    const attr = name => node.attrs?.find(a => a.name === name)?.value;
    const classes = (attr("class") || "").split(" ");
    if (["header", "footer", "svg", "canvas", "input", "img"].includes(tag) ||
        attr("aria-hidden") === "true" ||
        classes.some(c => ["vh", "skip", "short-action", "hero-portrait"].includes(c))) return "";

    const text = node.childNodes.map(render).join("");
    const block = value => "\n\n" + value.trim() + "\n\n";
    if (tag === "a") {
      const label = text.trim() || attr("aria-label")?.split(" (")[0];
      if (!label) return "";
      const link = `[${label.replace(/\s*\n\s*/g, " · ")}](${new URL(attr("href"), url)})`;
      return node.parentNode.tagName === "p" ? link : block(link);
    }
    if (tag === "h3" && node.parentNode.tagName === "a") return block(text);
    if (tag === "span" && node.parentNode.tagName === "h3") return text + " ";
    if (classes.includes("line")) return block(text);
    if (["h1", "h2", "h3"].includes(tag)) return block("#".repeat(Number(tag[1])) + " " + text.trim());
    if (tag === "summary" || tag === "dt") return block("### " + text);
    if (tag === "br") return "\n";
    if (["p", "dd", "li", "figcaption", "div", "section", "button"].includes(tag)) return block(text);
    if (["b", "small", "strong", "span"].includes(tag) &&
        ["a", "div", "span", "li"].includes(node.parentNode.tagName) &&
        !classes.includes("finish")) return text + "\n";
    return text;
  }
  const content = render(parseFragment(body)).trim().replace(/ +\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  return `Source: ${url}\n\n${content}`;
}
