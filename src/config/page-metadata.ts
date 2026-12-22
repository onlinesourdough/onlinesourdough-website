import offer from "./fermentary-offer.json";
import { pageSeo, siteData } from "./site-data";

export type PageKey = keyof typeof pageSeo;
const origin = siteData.seo.siteUrl;
const person = { "@id": "https://gustavonline.com/#person" };
const publisher = { "@id": origin + "/#organization" };
const site = { "@id": origin + "/#website" };

const shareVersion = "20261222b";

export function pageMetadata(key: PageKey) {
  const page = pageSeo[key];
  const { title, description, alt } = page;
  const url = origin + page.path;
  const noindex = "noindex" in page && page.noindex;
  const image = origin + "/assets/share/" + page.image + ".png?v=" + shareVersion;
  const imageId = { "@id": image + "#image" };
  const service = { "@id": origin + "/fermentary/#service" };
  const names = {
    description,
    robots: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    "theme-color": siteData.seo.themeColor,
    "twitter:card": "summary_large_image",
    "twitter:site": "@gustavonline",
    "twitter:creator": "@gustavonline",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    "twitter:image:alt": alt,
  };
  const properties = {
    "og:type": "website",
    "og:locale": "en_US",
    "og:site_name": siteData.brand,
    "og:url": url,
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": alt,
  };
  const graph = [
    {
      "@type": "Person", ...person, name: "Gustav Anderson",
      alternateName: ["Gustav", "gustavonline", "online sourdough dad"], url: "https://gustavonline.com/",
      image: "https://gustavonline.com/assets/gustav-portrait.jpg",
      email: offer.contactEmail, jobTitle: "Founder",
      knowsAbout: ["Business Operating Model", "Data and Context Architecture", "The Onlinesourdough Method", "AI Agents"],
      sameAs: ["https://www.youtube.com/@gustavonline", "https://www.linkedin.com/in/gustavandersonn/", "https://x.com/gustavonline", "https://github.com/gustavonline"],
      worksFor: [publisher],
    },
    {
      "@type": "Organization", ...publisher, name: siteData.brand,
      url: origin + "/", founder: person, sameAs: ["https://github.com/onlinesourdough"],
      logo: origin + "/apple-touch-icon.png",
    },
    { "@type": "WebSite", ...site, name: siteData.brand, url: origin + "/", inLanguage: "en", publisher },
    { "@type": "ImageObject", ...imageId, url: image, width: 1200, height: 630, caption: alt },
    {
      "@type": "WebPage", "@id": url + "#webpage", url, name: title, description, inLanguage: "en",
      isPartOf: site, publisher, author: person, primaryImageOfPage: imageId,
      ...(key === "fermentary" && { mainEntity: service }),
    },
    ...(key === "fermentary" ? [{
      "@type": "Service", ...service, name: "The Fermentary", url, description, provider: publisher,
      audience: { "@type": "BusinessAudience", audienceType: "Founders and small teams" },
      offers: offer.tiers.map(tier => ({
        "@type": "Offer", name: tier.label, url: url + "#investment",
        priceSpecification: [
          priceSpecification("USD", tier.usd),
          priceSpecification("DKK", tier.dkk),
        ],
      })),
    }, {
      "@type": "FAQPage", "@id": url + "#faq", isPartOf: { "@id": url + "#webpage" },
      mainEntity: offer.faqs.map(({ question, answer, linkLabel }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: {
          "@type": "Answer", text: linkLabel ? answer + " " + linkLabel + "." : answer,
        },
      })),
    }] : []),
  ];
  const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    .replaceAll("<", "\\u003c").replaceAll(">", "\\u003e").replaceAll("&", "\\u0026");
  return { title, url, noindex, names, properties, jsonLd };
}

function priceSpecification(priceCurrency: string, formatted: string) {
  const match = formatted.match(/^\$?([\d,]+(?:\.\d+)?)(?: (?:kr\.|DKK))?$/);
  if (!match) throw new Error("Invalid Fermentary price: " + formatted);
  return {
    "@type": "PriceSpecification",
    priceCurrency,
    price: Number(match[1].replaceAll(",", "")),
    valueAddedTaxIncluded: false,
  };
}
