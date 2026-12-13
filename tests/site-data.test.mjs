import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getExternalLinkAttributes } from "../src/components/link-attributes";
import { pageMetadata } from "../src/config/page-metadata";
import { siteData } from "../src/config/site-data";

describe("production copy and approved local family navigation", () => {
  it("keeps the four approved deliveries in their canonical order", () => {
    expect(
      siteData.offers.map(({ number, title, cta, status }) => ({ number, title, cta, status })),
    ).toEqual([
      { number: "01", title: "Content", cta: "Explore Content", status: "Follow along" },
      { number: "02", title: "Resources", cta: "Explore Resources", status: "Do it yourself" },
      {
        number: "03",
        title: "The Fermentary",
        cta: "Explore The Fermentary",
        status: "Done with you",
      },
      { number: "04", title: "Complete Bakes", cta: "Explore Complete Bakes", status: "Done for you" },
    ]);
  });

  it("keeps the homepage metadata consistent with visible copy and the static fallback", () => {
    const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
    expect(siteData.seo.title).toBe(`${siteData.page.hero.title} | onlinesourdough`);
    expect(siteData.page.hero.description).toContain(siteData.seo.description);
    expect(siteData.seo.ogTitle).toBe(siteData.seo.title);
    expect(siteData.seo.ogDescription).toBe(siteData.seo.description);
    expect(html).toContain(`<title>${siteData.seo.title}</title>`);
    expect(html).toContain(`content="${siteData.seo.description}"`);
  });

  it("keeps direct About metadata consistent with the shared page configuration", () => {
    const about = pageMetadata("about");
    expect(about.title).toBe(siteData.seo.aboutTitle);
    expect(about.names.description).toBe(siteData.seo.aboutDescription);
  });

  it("excludes retired labels and unsupported commercial or delivery claims", () => {
    const publicCopy = JSON.stringify({
      seo: siteData.seo,
      offers: siteData.offers.map(({ number, title, description, cta, status, href }) => ({
        number,
        title,
        description,
        cta,
        status,
        href,
      })),
    }).toLowerCase();

    for (const retiredLabel of [
      "inner circle",
      "business freedom ecosystem",
      "ai workspace",
      "blueprint",
      "guided bake",
      "complete course",
      "classroom",
      "ebook",
      "template library",
      "slack",
      "3 month",
      "6 month",
      "12 month",
      "open now",
      "limited availability",
      "by request",
    ]) {
      expect(publicCopy).not.toContain(retiredLabel);
    }
  });

  it("configures the accessible GitHub footer destination safely", () => {
    expect(siteData.footer.github).toEqual({
      label: "GitHub",
      href: "https://github.com/gustavonline",
    });
    expect(getExternalLinkAttributes(siteData.footer.github.href)).toEqual({
      target: "_blank",
      rel: "noopener noreferrer",
    });
  });

  it("opens every configured external HTTP(S) destination safely", () => {
    const externalHrefs = [
      ...siteData.offers.map((offer) => offer.href).filter((href) => /^https?:/.test(href)),
      ...siteData.footer.links.map((link) => link.href),
      siteData.footer.github.href,
    ];

    for (const href of externalHrefs) {
      expect(href).toMatch(/^https?:\/\//i);
      expect(getExternalLinkAttributes(href)).toEqual({
        target: "_blank",
        rel: "noopener noreferrer",
      });
    }

    for (const href of ["#menu", "/about", "/fermentary", "/fermentary/brochure", "/#menu", "/"]) {
      expect(getExternalLinkAttributes(href)).toEqual({});
    }
  });

  it("contains no machine-local paths or decorative em dashes", () => {
    const publicData = JSON.stringify({ seo: siteData.seo, offers: siteData.offers });
    expect(publicData).not.toMatch(/\/Users\/|Downloads|saas-template/);
    expect(publicData).not.toContain("—");
  });
});
