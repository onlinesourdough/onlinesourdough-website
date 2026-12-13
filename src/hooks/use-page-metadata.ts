import { useEffect } from "react";
import { pageMetadata, type PageKey } from "../config/page-metadata";

export function usePageMetadata(key: PageKey) {
  useEffect(() => {
    const { title, names, properties, url, jsonLd } = pageMetadata(key);
    document.title = title;
    for (const [name, content] of Object.entries(names)) getOrCreateMeta("name", name).content = content;
    for (const [property, content] of Object.entries(properties)) getOrCreateMeta("property", property).content = content;
    setCanonicalUrl(url);

    let script = document.querySelector<HTMLScriptElement>("script#seo-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "seo-jsonld";
      script.type = "application/ld+json";
      document.head.append(script);
    }
    script.textContent = jsonLd;
  }, [key]);
}

function getOrCreateMeta(attribute: "name" | "property", value: string) {
  const selector = `meta[${attribute}="${value}"]`;
  const existingMeta = document.querySelector<HTMLMetaElement>(selector);
  if (existingMeta) return existingMeta;

  const meta = document.createElement("meta");
  meta.setAttribute(attribute, value);
  document.head.append(meta);
  return meta;
}

function setCanonicalUrl(url: string) {
  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.setAttribute("rel", "canonical");
    document.head.append(canonicalLink);
  }

  canonicalLink.setAttribute("href", url);
}
