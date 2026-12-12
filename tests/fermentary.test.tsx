import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  FermentaryPage,
  FermentaryVideo,
} from "../src/features/landing/components/FermentaryPage";

describe("Fermentary video and brochure path", () => {
  it("offers inline brochure signup forms at top and bottom without mailto outreach", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    const forms = html.match(/<form\b[^>]*>/g) ?? [];
    expect(forms).toHaveLength(2);
    expect(html).toContain("Send me the brochure");
    expect(html).not.toMatch(/\$[0-9]|\d+ minutes|minimum term|one month|times a month|USD|DKK/i);
    expect(html).toContain("table-vignette-light.png");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("mailto:");
    expect(html).not.toContain("calendar.notion.so");
  });

  it("uses the 3-step Pair 1 architecture and points to the signup form inside the brochure", () => {
    const html = renderToStaticMarkup(<FermentaryPage />);
    expect(html).toContain("Map your business");
    expect(html).toContain("Build your architecture");
    expect(html).toContain("Keep it useful");
    expect(html.match(/class="step-viz"/g)).toHaveLength(3);
    for (const step of ["01", "02", "03"]) {
      for (const theme of ["light", "dark"]) {
        expect(html).toContain(`/assets/bakery/step-${step}-${theme}.png`);
      }
    }
    expect(html).not.toContain("/assets/architecture/");
    expect(html).toContain("See the full architecture");
    expect(html).toContain('href="https://resources.onlinesourdough.com/architecture/"');
    expect(html).toContain("fill out the short form inside it");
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
