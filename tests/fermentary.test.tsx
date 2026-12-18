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
    expect(html.indexOf("table-vignette-light.png")).toBeLessThan(
      html.indexOf("<h1>The Fermentary</h1>"),
    );
    expect(html).toContain("Private <em>communication</em> &amp; shared room");
    expect(html).toContain("one working day, Monday to Friday");
    expect(html).toContain("Included with <em>every plan</em>");
    expect(html).not.toContain("What we work on");
    expect(html).not.toContain("Available with every plan");
    expect(html.match(/class="stack-num"/g)).toHaveLength(14);
    expect(html.match(/class="stack-group"/g)).toHaveLength(3);
    expect(html.match(/class="stack-tag is-upcoming"/g)).toHaveLength(2);
    expect(html).toContain("Working together");
    expect(html).toContain("What we build &amp; install together");
    expect(html).toContain("Access &amp; early releases");
    expect(html).toContain("Under development");
    expect(html).toContain("Early access");
    expect(html).toContain("When we start");
    expect(html).not.toContain("Most popular");
    expect(html).not.toContain("#resources");
    expect(html).toContain("OSM Plugin installation &amp; updates");
    expect(html).toContain("OSM MCP server setup");
    expect(html).toContain("Full access to Starters");
    expect(html).toContain("Copywriter");
    expect(html).toContain("Video editor");
    expect(html).toContain("Accounting");
    expect(html).not.toContain("GrokBot");
    expect(html).toContain("Browse Starters");
    expect(html).toContain("partner perks where available");
    expect(html).toContain("Your Business <em>Operating Model</em>");
    expect(html).toContain("Value streams");
    expect(html).toContain("Governance &amp; approvals");
    expect(html).toContain("TOGAF Business Architecture");
    expect(html).toContain("A New Shape for Work");
    expect(html).toContain("Talk Notion Ep. 31");
    expect(html).toContain("table-vignette-light.png");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("calendar.notion.so");

    for (const tier of offer.tiers) {
      expect(html).toContain(tier.usd);
      expect(html).toContain(tier.dkk);
      expect(tier.dkk).toContain("DKK");
    }

    expect(html).toContain(`mailto:${offer.contactEmail}`);
    expect(html).toContain(`aria-label="Copy ${offer.contactEmail}"`);
    expect(html).not.toContain("&amp;body=");
    expect(html).toContain('aria-label="Message Gustav"');
    expect(html).toContain("How much time does it take each week?");
    expect(html).toContain("Is this just AI automation?");
    expect(html).toContain("How does the shared learning room work?");
    expect(html).not.toContain('id="local"');
    expect(html).toContain("How we <em>work</em>");
    expect(html).toContain("No minimum term");
    expect(html).toContain("What does it <em>cost?</em>");
    expect(html).toContain('href="#join">Get started with 2 sessions / month');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain("2 × 90-min 1:1 sessions, direct channel &amp; shared room");
    expect(html).toContain("What about Levain and personal fine-tuned models?");
    expect(html).toContain("Levain workspace");
    expect(html).toContain("Personal fine-tuned models");
    expect(html).not.toContain("90 minutes online");
    expect(html).not.toContain("macro.com");
    expect(html).not.toContain("Open the Notion brochure");
  });

  it("lists the topics in reading order and puts inclusions just before pricing", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    const topics = html.split('class="topics"')[1].split("</nav>")[0];
    const ids = [
      "plan",
      "communication",
      "model",
      "osm",
      "early-access",
      "included",
      "investment",
    ];
    expect([...topics.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])).toEqual(
      ids,
    );
    expect(
      [...html.matchAll(/<section [^>]*id="([^"]+)"/g)].map((m) => m[1]),
    ).toEqual([...ids, "join", "faq"]);
    expect(html.indexOf("Questions before you start")).toBeGreaterThan(
      html.indexOf('id="join"'),
    );
  });

  it("shows all three workbench steps, tool-agnostic architecture layers and Starters links", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    expect(html).toContain("Onboarding");
    expect(html).toContain("Together");
    expect(html).toContain("On your own");
    expect(html.match(/class="step-viz"/g)).toHaveLength(3);
    expect(html).toContain('data-scene="wall-map"');
    expect(html).toContain('data-scene="wall-loop"');
    expect(html).toMatch(/Collaboration Layer.*Agent Layer.*Context Layer/);
    expect(html).not.toContain("step-02-");
    expect(html).not.toContain("/assets/architecture/");
    expect(html).not.toContain("/assets/resources/logos/");
    expect(html).toContain(
      'href="https://starters.onlinesourdough.com/the-method/"',
    );
    expect(html).toContain("See my own architecture");
    expect(html).toContain(
      'href="https://starters.onlinesourdough.com/architecture/"',
    );
    expect(html).toContain(
      'href="https://starters.onlinesourdough.com/guide/osm-setup-guide/"',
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
