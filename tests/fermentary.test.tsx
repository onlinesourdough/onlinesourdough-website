import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  FermentaryPage,
  FermentaryVideo,
} from "../src/features/landing/components/FermentaryPage";
import offer from "../src/config/fermentary-offer.json";

describe("Fermentary page, visual value stack and direct email flow", () => {
  it("shows transparent pricing from the shared offer config, ongoing support and contact options", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    expect(html).toContain("<h1>The Fermentary</h1>");
    expect(html).toContain("Private <em>communication</em>");
    expect(html).toContain("one working day, Monday to Friday");
    expect(html).toContain("Available now");
    expect(html).toContain("What we work on");
    expect(html.match(/Upcoming early access/g)).toHaveLength(2);
    expect(html).toContain('alt="Loom" title="Loom"');
    expect(html).not.toContain("GrokBot");
    expect(html).toContain("Browse Starters");
    expect(html).toContain("partner perks where available");
    expect(html).toContain("My AI Operating Model");
    expect(html.replace(/<[^>]*>/g, "")).not.toContain("Notion");
    expect(html).toContain("table-vignette-light.png");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("calendar.notion.so");

    for (const tier of offer.tiers) {
      expect(html).toContain(tier.usd);
      expect(html).toContain(tier.dkk);
    }

    expect(html).toContain(`mailto:${offer.contactEmail}`);
    expect(html).toContain(`aria-label="Copy ${offer.contactEmail}"`);
    expect(html).not.toContain("&amp;body=");
    expect(html).toContain('aria-label="Message Gustav"');
    expect(html).toContain("How much time does it take each week?");
    expect(html).toContain("Is this just AI automation?");
    expect(html).not.toContain('id="local"');
    expect(html).toContain("From our first <em>session</em>");
    expect(html).toContain("No minimum term");
    expect(html).toContain("What does it <em>cost?</em>");
    expect(html).toContain("What about Levain and personal fine-tuned models?");
    for (const icon of [
      "notebook",
      "laptop",
      "loom",
      "levain",
      "personal-model",
    ])
      expect(html).toContain(`src="/assets/bakery/${icon}.png"`);
    expect(html).not.toContain("macro.com");
    expect(html).not.toContain("Open the Notion brochure");
  });

  it("lists the topics in reading order and puts inclusions just before pricing", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    const topics = html.split('class="topics"')[1].split("</nav>")[0];
    const ids = ["plan", "included", "model", "resources", "investment"];
    expect([...topics.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])).toEqual(ids);
    expect([...html.matchAll(/<section [^>]*id="([^"]+)"/g)].map((m) => m[1]))
      .toEqual([...ids, "join", "faq"]);
    expect(html.indexOf("Questions before you start")).toBeGreaterThan(
      html.indexOf('id="join"'),
    );
    expect(html).toContain("Keep your starter ready for what comes next");
    expect(html).toContain("What’s <em>included</em>");
  });

  it("shows all three workbench steps, architecture layers and Starters links", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    expect(html).toContain("Map your business");
    expect(html).toContain("Build together");
    expect(html).toContain("Run it on your own");
    expect(html.match(/class="step-viz"/g)).toHaveLength(3);
    expect(html).toContain('data-scene="wall-map"');
    expect(html).toContain('data-scene="wall-loop"');
    expect(html).toMatch(/Collaboration Layer.*Agent Layer.*Context Layer/);
    expect(html).not.toContain("step-02-");
    expect(html).not.toContain("/assets/architecture/");
    expect(html).toContain("Our first session");
    expect(html).toContain(
      'href="https://starters.onlinesourdough.com/collection/onlinesourdough-method/map-your-business/"',
    );
    expect(html).toContain("See my own architecture");
    expect(html).toContain(
      'href="https://starters.onlinesourdough.com/architecture/"',
    );
    expect(html).toContain("Keep it useful");
    expect(html).toContain(
      'href="https://starters.onlinesourdough.com/collection/onlinesourdough-method/keep-it-current/"',
    );
  });

  it("embeds only a configured YouTube ID, without autoplay or watch gating", () => {
    const html = renderToStaticMarkup(
      <FermentaryVideo youtubeId="abcdefghijk" />,
    );
    expect(html).toContain(
      'src="https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0"',
    );
    expect(html).toContain(
      'title="The Fermentary: making data and AI useful in your business"',
    );
    expect(html).not.toContain("autoplay");
    expect(html).not.toContain("Video coming soon");
  });

  it("does not embed an arbitrary URL or malformed video ID", () => {
    for (const id of [
      "",
      "bad-id",
      "https://example.com/video",
      "abcdefghijk?autoplay=1",
    ]) {
      const html = renderToStaticMarkup(<FermentaryVideo youtubeId={id} />);
      expect(html).not.toContain("<iframe");
      expect(html).toContain("table-vignette-light.png");
    }
  });
});
