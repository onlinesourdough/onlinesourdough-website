import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
  createRootRoute,
} from "@tanstack/react-router";
import { WalkInCounter } from "../src/bakery/WalkInCounter";

describe("The bakery menu", () => {
  it("names the destination of every choice without making them look like steps", async () => {
    const routeTree = createRootRoute({
      component: () => <WalkInCounter theme="light" />,
    });
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await router.load();
    const html = renderToStaticMarkup(<RouterProvider router={router} />);
    const links = html.match(/<a\b[^>]*>.*?<\/a>/g) ?? [];
    expect(links).toHaveLength(4);
    expect(links[1]).toContain("<h3>Starters</h3>");
    expect(links[1]).toContain("Build your own starter, step by step. Free guides and setups.");
    expect(links[2]).toContain("1:1");
    expect(links[2]).not.toMatch(/one[ -](to|on)[ -]one/i);
    const modes = [
      "Watch me figure it out",
      "Do it yourself",
      "Build it with me",
      "Have me build it",
    ];
    for (const [i, [url, action]] of [
      ["youtube.com/@gustavonline", "Watch on YouTube"],
      ["starters.onlinesourdough.com/", "Start free"],
      ["/fermentary", "Work with me"],
      ["gustavanderson.notion.site/", "Describe a project"],
    ].entries()) {
      expect(links[i]).toContain(url);
      expect(links[i]).toContain(modes[i]);
      expect(links[i]).toContain(action);
      expect(links[i]).not.toMatch(/>0[1-4]</);
    }
  });
});
