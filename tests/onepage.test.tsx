import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LandingPage } from "../src/features/landing/components/LandingPage";
describe("The bakery homepage", () => {
  const page = renderToStaticMarkup(<LandingPage />);
  const hero = page.split("</section>")[0];
  it("keeps the portrait, rotating headline and two links together", () => {
    expect(hero).toContain('class="studio-view"');
    expect(hero).toContain(
      'aria-label="My business runs on sourdough."',
    );
    expect(hero.match(/class="line( active)?"/g)).toHaveLength(4);
    expect(hero).toContain('class="hero-portrait" href="#about"');
    expect(hero).toContain('src="/assets/gustav-natural-480.webp"');
    expect(hero).toContain('href="/fermentary/">Work with me</a>');
    expect(hero).toContain('href="#method">Why sourdough?');
    expect(hero).toContain(
      "Welcome to my online bakery. I help founders and small teams turn what they know about their business into leverage they own.",
    );
    expect(hero).not.toMatch(/\bAI\b/);
    expect([...hero.matchAll(/class="line(?: active)?">(.+?) <span class="finish">(.+?) <em>(.+?)<\/em>/g)]
      .map(match => match.slice(1))).toEqual([
      ["My business runs", "on", "sourdough."],
      ["Rent the oven.", "Own the", "starter."],
      ["Make more time for", "the", "work you love."],
      ["Build a business", "you", "love running."],
    ]);
    const method = page.split('id="method"')[1].split("</section>")[0];
    expect(method).toContain("What is your <em>starter?</em>");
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
      "build",
      "start",
      "letter",
      "newsletter",
      "reading-title",
    ];
    const pos = ids.map((id) => page.indexOf('id="' + id + '"'));
    expect(pos.every((x, i) => x >= 0 && (!i || x > pos[i - 1]))).toBe(true);
    expect(page).toContain("One plan for me and Loom");
    expect(page).toContain("Owning my personal models");
    expect(page).toContain("Minecraft on Twitch");
    expect(page).toContain("set up our Wi-Fi router");
    expect(page).toContain("customer records, past projects, emails and files");
    expect(page).toContain("How do you decide what to charge?");
    expect(page).toContain("switch ovens tomorrow and take your starter with you");
    expect(page).toContain("Turn know-how into a new offer");
    expect(page).toContain("Build a leaner business");
    expect(page).toContain("Systematize recurring deliverables");
    expect(page).toContain("Work on your business, not in it");
    expect(page).toContain("MAKEEN Energy");
    expect(page).toContain("Back in 2022, I was running Organic Universe");
    expect(page).toContain("Coming soon on YouTube");
    expect(page).not.toContain("·");
    expect(page).not.toContain("Notion");
    expect(page).toContain("https://gustavonline.com/newsletter/");
    expect(page.match(/<h1 /g)).toHaveLength(1);
    expect(page.match(/type="email"/g)).toHaveLength(1);
    expect(page).not.toMatch(/draft\.html|localhost:|preview only/i);
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g))
      expect(page).toContain('id="' + id + '"');
  });
});
