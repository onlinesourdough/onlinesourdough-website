import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  FermentaryPage,
  FermentaryVideo,
} from "../src/features/landing/components/FermentaryPage";
import offer from "../src/config/fermentary-offer.json";

describe("Fermentary page, visual value stack and direct email flow", () => {
  it("shows transparent pricing from the shared offer config, 60-90 day phases and direct email CTA", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    expect(html).toContain("The Fermentary");
    expect(html).toContain("table-vignette-light.png");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("calendar.notion.so");

    for (const tier of offer.tiers) {
      expect(html).toContain(tier.usd);
      expect(html).toContain(tier.dkk);
    }

    expect(html).toContain(`mailto:${offer.contactEmail}`);
    expect(html).toContain("Copy the questions");
    expect(html).toContain("60–90 days");
    expect(html).toContain("No minimum term");
    expect(html).toContain("In development · Outside the monthly plan");
    expect(html).not.toContain("macro.com");
    expect(html).not.toContain("Open the Notion brochure");
  });

  it("shows all three workbench steps, architecture layers and Resources links", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    expect(html).toContain("Map your business");
    expect(html).toContain("Try it together");
    expect(html).toContain("Run it on your own");
    expect(html.match(/class="step-viz"/g)).toHaveLength(3);
    expect(html).toContain('data-scene="wall-map"');
    expect(html).toContain('data-scene="wall-loop"');
    expect(html).toMatch(/Collaboration Layer.*Agent Layer.*Context Layer/);
    expect(html).not.toContain("step-02-");
    expect(html).not.toContain("/assets/architecture/");
    expect(html).toContain("Pick one outcome");
    expect(html).toContain(
      'href="https://resources.onlinesourdough.com/collection/onlinesourdough-method/map-your-business/"',
    );
    expect(html).toContain("See my own architecture");
    expect(html).toContain(
      'href="https://resources.onlinesourdough.com/architecture/"',
    );
    expect(html).toContain("Keep it current");
    expect(html).toContain(
      'href="https://resources.onlinesourdough.com/collection/onlinesourdough-method/keep-it-current/"',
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
