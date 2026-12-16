import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LandingPage } from "../src/features/landing/components/LandingPage";
describe("The bakery homepage", () => {
  const page = renderToStaticMarkup(<LandingPage />);
  const hero = page.split("</section>")[0];
  it("keeps the portrait, rotating headline and two links together", () => {
    expect(hero).toContain('class="studio-view"');
    expect(hero).toContain(
      'aria-label="Make more time for the work you love."',
    );
    expect(hero.match(/class="line( active)?"/g)).toHaveLength(4);
    expect(hero).toContain('class="hero-portrait" href="#about"');
    expect(hero).toContain('src="/assets/gustav-natural-480.webp"');
    expect(hero).toContain('href="/fermentary/">Work with me 1:1');
    expect(hero).toContain('href="#start">Explore');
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
      "build",
      "letter",
      "start",
      "newsletter",
    ];
    const pos = ids.map((id) => page.indexOf('id="' + id + '"'));
    expect(pos.every((x, i) => x >= 0 && (!i || x > pos[i - 1]))).toBe(true);
    expect(page).toContain("One plan for me and Loom");
    expect(page).toContain("Spend less on software");
    expect(page).toContain("https://gustavonline.com/newsletter/");
    expect(page.match(/<h1 /g)).toHaveLength(1);
    expect(page.match(/type="email"/g)).toHaveLength(1);
    expect(page).not.toMatch(/draft\.html|localhost:|preview only/i);
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g))
      expect(page).toContain('id="' + id + '"');
  });
});
