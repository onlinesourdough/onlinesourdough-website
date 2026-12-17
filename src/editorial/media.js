import { useEffect, useState } from "react";
import { retiredCopy, retiredProse } from "../config/public-copy";
import fallback from "./media.json";

const endpoint = "https://gustavonline-api.gustavonline.workers.dev/media";
const channels = {
  linkedin: {
    action: "Read on LinkedIn",
    hosts: ["linkedin.com", "lnkd.in"],
  },
  x: { action: "Read on X", hosts: ["x.com", "twitter.com"] },
  youtube: {
    action: "Watch on YouTube",
    hosts: ["youtube.com", "youtu.be"],
  },
};

export function latestMedia(posts, now = Date.now()) {
  if (!Array.isArray(posts)) return fallback;
  return fallback.map((card) => {
    const { action, hosts } = channels[card.id];
    let latest = card;
    for (const post of posts) {
      if (
        post?.id !== card.id ||
        typeof post.title !== "string" ||
        !post.title.trim() ||
        typeof post.date !== "string" ||
        retiredCopy.test(post.title) || retiredProse.test(post.title) || /60.?90 days/i.test(post.title)
      )
        continue;
      const date = Date.parse(post.date);
      if (
        !Number.isFinite(date) ||
        date > now ||
        (latest.date && date <= Date.parse(latest.date))
      )
        continue;
      if (!URL.canParse(post.link)) continue;
      const url = new URL(post.link);
      if (
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        url.port ||
        !hosts.includes(url.hostname.replace(/^www\./, ""))
      )
        continue;
      const danish = card.id === "linkedin" && post.language === "da";
      latest = {
        id: card.id,
        label: card.label,
        action: danish ? "Read in Danish" : action,
        language: danish ? "da" : undefined,
        title: post.title,
        date: post.date,
        link: url.href,
      };
    }
    return latest;
  });
}

export function useMedia() {
  const [media, setMedia] = useState(fallback);
  useEffect(() => {
    if (
      !["onlinesourdough.com", "www.onlinesourdough.com"].includes(
        location.hostname,
      ) ||
      !navigator.onLine
    )
      return;
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => setMedia(latestMedia(data?.posts)))
      .catch(() => {
        /* Keep the initial cards when offline or unmounted. */
      });
    return () => controller.abort();
  }, []);
  return media;
}
