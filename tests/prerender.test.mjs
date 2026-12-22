import { readFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { contextFiles } from "../scripts/llms.mjs";
import { router } from "../src/router";
import { pageMetadata } from "../src/config/page-metadata";
import offer from "../src/config/fermentary-offer.json";
import { resourcesOrigin } from "../src/family/preview";
import { retiredCopy } from "../src/config/public-copy";

describe("Prerendered site and machine-readable content", () => {
  it("keeps the published Markdown in sync with both React routes", async () => {
    const pages = [];
    for (const key of ["home", "fermentary"]) {
      const metadata = pageMetadata(key);
      const path = new URL(metadata.url).pathname.slice(0, -1) || "/";
      router.update({ history: createMemoryHistory({ initialEntries: [path] }) });
      await router.load();
      const body = renderToStaticMarkup(createElement(RouterProvider, { router }));
      expect(body).not.toMatch(retiredCopy);
      const nav = body.split('<nav aria-label="Main">')[1].split("</nav>")[0];
      expect([...nav.matchAll(/href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(m => m.slice(1))).toEqual([
        ["/fermentary/", "Work with me"],
        ["/#about", "About"],
        ["/#newsletter", "Newsletter"],
        ["https://starters.onlinesourdough.com/", "Starters"],
      ]);
      expect(body.split("<footer")[1]).toContain('href="https://starters.onlinesourdough.com/">Starters');
      pages.push({ key, body, ...metadata });
    }
    const files = contextFiles(pages, resourcesOrigin);
    for (const [file, text] of Object.entries(files)) {
      expect(text).toBe(await readFile(new URL("../public/" + file, import.meta.url), "utf8"));
      expect(text).not.toMatch(retiredCopy);
    }
    expect(files["llms.txt"]).toContain("https://mcp.onlinesourdough.com/mcp");
    expect(files["llms.txt"]).toContain("https://github.com/onlinesourdough/OSM-plugin");
    expect(files["llms-full.txt"]).toContain("# My business runs on a sourdough starter.");
    expect(files["llms-full.txt"]).toContain("## Exactly what is a sourdough starter?");
    for (const { question, answer } of offer.faqs) {
      expect(files["llms-full.txt"]).toContain(`### ${question}\n\n${answer}`);
    }
    for (const { detail } of offer.practicalTerms.slice(1)) expect(files["llms-full.txt"]).toContain(detail);
  });

  it("uses the current person, prices and visible FAQ answers in JSON-LD", () => {
    const graph = JSON.parse(pageMetadata("fermentary").jsonLd)["@graph"];
    const byType = type => graph.find(node => node["@type"] === type);
    expect(byType("Person")).toMatchObject({
      "@id": "https://gustavonline.com/#person", name: "Gustav Anderson",
      alternateName: ["Gustav", "gustavonline", "online sourdough dad"],
    });
    expect(byType("Service").offers).toEqual(offer.tiers.map(tier => ({
      "@type": "Offer", name: tier.label, url: "https://onlinesourdough.com/fermentary/#investment",
      priceSpecification: ["USD", "DKK"].map(currency => ({
        "@type": "PriceSpecification", priceCurrency: currency,
        price: Number(tier[currency.toLowerCase()].replace(/[^0-9]/g, "")), valueAddedTaxIncluded: false,
      })),
    })));
    expect(byType("FAQPage").mainEntity).toEqual(offer.faqs.map(faq => ({
      "@type": "Question", name: faq.question,
      acceptedAnswer: {
        "@type": "Answer", text: [faq.answer, faq.linkLabel && faq.linkLabel + "."].filter(Boolean).join(" "),
      },
    })));
    expect(pageMetadata("home").jsonLd).not.toMatch(/FAQPage|PriceSpecification/);
  });
});
