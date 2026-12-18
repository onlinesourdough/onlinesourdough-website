import { describe, expect, it } from "vitest";
import { latestMedia } from "../src/editorial/media";
import fallback from "../src/editorial/media.json";

describe("From my messy desk", () => {
  const now = Date.parse("2026-12-17");
  const post = {
    id: "x",
    link: "https://x.com/gustavonline/status/123",
    title: "Latest",
    date: "2026-12-16",
  };

  it("keeps platform names separate from language and publication status", () => {
    expect(fallback.map((card) => card.label)).toEqual([
      "LinkedIn",
      "X",
      "YouTube",
    ]);
    expect(fallback.map((card) => card.action)).toEqual([
      "Read in Danish",
      "Read on X",
      "Coming soon on YouTube",
    ]);
    const [linkedin] = latestMedia(
      [
        {
          ...post,
          id: "linkedin",
          language: "da",
          link: "https://linkedin.com/posts/123",
        },
      ],
      now,
    );
    expect(linkedin).toMatchObject({
      title: post.title,
      label: "LinkedIn",
      action: "Read in Danish",
      language: "da",
    });
  });

  it("keeps all three fallback cards for malformed, unsafe, older and future entries", () => {
    expect(latestMedia(null)).toEqual(fallback);
    expect(
      latestMedia(
        [
          null,
          { ...post, date: "2026-12-01" },
          { ...post, date: "2026-12-18" },
          { ...post, link: "javascript:alert(1)" },
          { ...post, link: "https://other.example" },
          { ...post, title: "" },
          { ...post, id: "linkedin" },
        ],
        now,
      ),
    ).toEqual(fallback);
  });

  it("replaces only matching channels, including the first published video", () => {
    const cards = latestMedia(
      [
        { ...post, id: "youtube", link: "https://youtu.be/abcdefghijk" },
        post,
        { ...post, title: "Older", date: "2026-12-15" },
      ],
      now,
    );
    expect(cards[0]).toEqual(fallback[0]);
    expect(cards[1]).toMatchObject(post);
    expect(cards[2]).toMatchObject({
      label: "YouTube",
      action: "Watch on YouTube",
    });
  });
});
