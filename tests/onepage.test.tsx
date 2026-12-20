import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LandingPage } from "../src/features/landing/components/LandingPage";
describe("The bakery homepage", () => {
  const page = renderToStaticMarkup(<LandingPage />);
  const hero = page.split("</section>")[0];
  it("keeps the portrait, static headline and two links together", () => {
    expect(hero).toContain('class="studio-view"');
    expect(hero).toContain(
      'aria-label="My business runs on a sourdough starter."',
    );
    expect(hero.match(/class="line( active)?"/g)).toHaveLength(1);
    expect(hero).toContain('class="hero-portrait" href="#about"');
    expect(hero).toContain('src="/assets/gustav-natural-480.webp"');
    expect(hero).toContain('href="#about">Show me</a>');
    expect(hero).toContain('href="/fermentary/">Work with me</a>');
    expect(hero).toContain(
      "Not the bread kind. An online starter for how my business actually works. Scroll down and I’ll show you.",
    );
    expect(hero).not.toMatch(/\bAI\b/);
    expect([...hero.matchAll(/class="line(?: active)?">(.+?) <span class="finish">(.+?) <em>(.+?)<\/em>/g)]
      .map(match => match.slice(1))).toEqual([
      ["My business runs on", "a", "sourdough starter."],
    ]);
    const about = page.split('id="about"')[1].split("</section>")[0];
    expect(about).not.toContain("/assets/gustav-portrait.jpg");
    expect(about).toContain("/assets/letters/office-display.webp");
    const method = page.split('id="method"')[1].split("</section>")[0];
    expect(method).toContain("Exactly what a <em>sourdough starter</em> is");
    expect(method).toContain("flour and water");
    expect(method).toContain("Data and context.");
    expect(method).toContain("/assets/letters/sourdough-pots.webp");
    expect(method).toContain("/assets/letters/sourdough-loaf.jpg");
    expect(method).toContain("This is why I started asking questions.");
    expect(method.split("</p>").at(-1)).toContain("https://starters.onlinesourdough.com/the-method/");
    expect(method.split("</p>").at(-2)).toContain(
      "Together, we turn your data and context into valuable work by rethinking how people, software, and AI agents transform your business.",
    );
    expect(hero.split('class="actions"')[1]).not.toContain("<svg");
  });
  it("targets the heading above the counter with four choices", () => {
    expect(page).toContain('<h2 id="start">Four ways to get ');
    expect(page.indexOf('id="start"')).toBeLessThan(
      page.indexOf('class="room"'),
    );
    expect(page.match(/class="case-detail"/g)).toHaveLength(4);
    expect(page.match(/class="offer"/g)).toHaveLength(4);
    expect(page).toContain('class="offer" href="/fermentary/"');
    expect(page).toContain('data-crop="24,0,504,282"');
  });
  it("keeps the stories, media and signup in order", () => {
    const ids = [
      "about",
      "method",
      "inside",
      "stories",
      "build",
      "start",
      "letter",
      "reading-title",
      "newsletter",
    ];
    const pos = ids.map((id) => page.indexOf('id="' + id + '"'));
    expect(pos.every((x, i) => x >= 0 && (!i || x > pos[i - 1]))).toBe(true);
    expect(page).toContain('href="/stories/"');
    expect(page).toContain("Read the stories");
    expect(page).toContain("One plan for me and Loom");
    expect(page).toContain("Owning my personal models");
    expect(page).toContain("Minecraft on Twitch");
    expect(page).toContain("setting up our Wi-Fi router");
    expect(page).toContain("Apple products from the US");
    expect(page).toContain("300 DKK");
    expect(page).toContain("raw facts your business creates every day");
    expect(page).toContain("meaning, relationships and rules");
    expect(page).toContain("your business stays adaptable");
    expect(page).toContain("Turn know-how into a new offer");
    expect(page).toContain("Build a leaner business");
    expect(page).toContain("Systematize recurring deliverables");
    expect(page).toContain("Work on your business, not in it");
    expect(page).toContain("Deco Group");
    expect(page).toContain("MAKEEN Energy");
    expect(page).toContain("December 2026");
    expect(page).toContain("Coming soon on YouTube");
    expect(page).not.toContain("·");
    expect(page).not.toContain("Notion");
    expect(page).toContain("https://gustavonline.com/newsletter/");
    expect(page.match(/<h1 /g)).toHaveLength(1);
    expect(page.match(/type="email"/g)).toHaveLength(2);
    expect(page).not.toMatch(/draft\.html|localhost:|preview only/i);
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g))
      expect(page).toContain('id="' + id + '"');
  });
});
