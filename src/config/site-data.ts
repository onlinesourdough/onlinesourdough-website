import { resourcesOrigin } from "../family/preview";

export const fermentaryBrochureUrl = "https://app.notion.com/p/3be6d2e17f5680d9958bcf322dcef181";
export const fermentarySignupUrl = "/fermentary/brochure";
export const fermentaryFormAction = "https://app.kit.com/forms/10082012/subscriptions";
const fermentaryContactBody = [
  "Hi Gustav,", "",
  "I would like to explore working together in The Fermentary.", "",
  "1. My business and what I would like help with first:", "",
  "2. The tools I use today:", "",
  "3. The session level and start date I am considering:", "",
].join("\r\n");
export const fermentaryContactUrl = "mailto:hello@gustavonline.com?subject="
  + encodeURIComponent("The Fermentary") + "&body=" + encodeURIComponent(fermentaryContactBody);
const projectUrl = "https://gustavanderson.notion.site/4336d2e17f5681cca91efe05ff16540b?pvs=105";
const fermentaryHref = "/fermentary";

export const gustavPortrait = "/assets/gustav-natural-480.webp";

export type Offer = {
  number: string;
  title: string;
  description: string;
  cta: string;
  status: string;
  href: string;
  image: {
    src: string;
    alt: string;
  };
};

export type StudioOffer = {
  label: string;
  title: string;
  description: string;
  action: string;
  href: string;
  current: boolean;
};

const homeHero = {
  title: "My business runs on a sourdough starter.",
  description:
    "Not the bread kind. My girlfriend bakes real sourdough. I stole her method so businesses can own their data and context, and make technology and AI work for them.",
};

export const siteData = {
  brand: "onlinesourdough",
  themeStorageKey: "onlinesourdough-theme",
  assets: {
    logo: "/assets/onlinesourdough-mark-large-pixel-v3.svg",
  },
  seo: {
    siteUrl: "https://onlinesourdough.com",
    themeColor: "#f8f2e8",
    title: `${homeHero.title} | onlinesourdough`,
    description: homeHero.description,
    aboutTitle: "The Onlinesourdough Method | onlinesourdough",
    aboutDescription:
      "Why sourdough? Gustav explains how The Onlinesourdough Method turns the data and context you keep from one project into a starter for the next.",
    ogTitle: `${homeHero.title} | onlinesourdough`,
    ogDescription: homeHero.description,
  },
  navigation: {
    offers: "Offers",
    menu: "Start here",
    about: "About",
  },
  studioOffers: [
    {
      label: "DONE FOR YOU",
      title: "Complete Bakes",
      description: "I design, build and hand over a project for your business.",
      action: "Describe a project",
      href: projectUrl,
      current: false,
    },
    {
      label: "STARTERS & 1:1 COLLABORATION",
      title: "onlinesourdough",
      description:
        "Practical guides and ongoing 1:1 collaboration for founders and small teams who want AI to understand and help with their work.",
      action: "Current offer",
      href: "/",
      current: true,
    },
  ] satisfies StudioOffer[],
  page: {
    hero: homeHero,
    menu: {
      ariaLabel: "Four ways to get started",
    },
  },
  offers: [
    {
      number: "01",
      title: "Content",
      description: "Find an idea worth trying. See how I run my own business this way, and adapt what fits yours.",
      cta: "Explore Content",
      status: "Follow along",
      href: "https://www.youtube.com/@gustavonline",
      image: {
        src: "/assets/content-lofi-v3-transparent.png",
        alt: "Codex and Claude Code working with orange data tiles on a publishing desk",
      },
    },
    {
      number: "02",
      title: "Starters",
      description:
        "Guides, setups and methods to build your own starter.",
      cta: "Explore Starters",
      status: "Do it yourself",
      href: resourcesOrigin + "/",
      image: {
        src: "/assets/resources-lofi-v3-transparent.png",
        alt: "Codex and Claude Code peeking from a folder of resources",
      },
    },
    {
      number: "03",
      title: "The Fermentary",
      description:
        "Build your starter with me. In ongoing 1:1 sessions we structure your data and context.",
      cta: "Explore The Fermentary",
      status: "Done with you",
      href: fermentaryHref,
      image: {
        src: "/assets/inner-circle-lofi-v3-transparent.png",
        alt: "Codex and Claude Code tending a sourdough starter and arranging data tiles around a shared worktable",
      },
    },
    {
      number: "04",
      title: "Complete Bakes",
      description:
        "Hand over a problem you want solved. We agree on the result, and I take it from scoping to rollout.",
      cta: "Explore Complete Bakes",
      status: "Done for you",
      href: projectUrl,
      image: {
        src: "/assets/complete-bake-lofi-v3-transparent.png",
        alt: "Workshop with a warm oven, Codex on the computer and Claude Code working on the server",
      },
    },
  ] satisfies Offer[],
  footer: {
    github: {
      label: "GitHub",
      href: "https://github.com/gustavonline",
    },
    links: [
      {
        label: "gustavonline",
        href: "https://gustavonline.com",
      },
    ],
  },
};

const newsletterCard = {
  image: "newsletter",
  alt: "Notes from Gustav, the onlinesourdough newsletter. A notebook, coffee and a camera on a wooden desk.",
};

export const pageSeo = {
  home: {
    path: "/",
    title: siteData.seo.title,
    description: siteData.seo.description,
    image: "home",
    alt: "A laptop and a bread oven share a workbench at onlinesourdough.",
  },
  about: {
    path: "/about/",
    title: siteData.seo.aboutTitle,
    description: siteData.seo.aboutDescription,
    image: "method",
    alt: "Why sourdough? The Onlinesourdough Method. A laptop and bread on a sunlit table.",
  },
  fermentary: {
    path: "/fermentary/",
    title: "The Fermentary | onlinesourdough",
    description: "Business transformation through data, context and agentic systems. Work 1:1 with Gustav to build a Business Operating Model you own.",
    image: "fermentary",
    alt: "The Fermentary 1:1. Build your Business Operating Model. Two chairs at a table with a laptop.",
  },
  stories: {
    path: "/stories/",
    title: "Founder stories | onlinesourdough",
    description: "What Gustav has been building in his own business and with other founders in Denmark.",
    image: "fermentary",
    alt: "Founder stories from Gustav's desk at onlinesourdough.",
  },
  brochure: {
    path: "/fermentary/brochure/",
    title: "Get the Fermentary brochure | onlinesourdough",
    description: "Ongoing 1:1 sessions to build your Business Operating Model. Get the Fermentary brochure with our approach, session levels, pricing and terms.",
    image: "brochure",
    alt: "The Fermentary brochure. Sessions, pricing and terms. A folder of papers and drawing tools.",
    noindex: true,
  },
  newsletter: {
    path: "/newsletter/",
    title: "Notes from Gustav | onlinesourdough newsletter",
    description: "Short letters from my desk on running a business, how technology is changing the way we work, and what I am building and learning along the way.",
    ...newsletterCard,
  },
  thanks: {
    path: "/newsletter/thank-you/",
    title: "Newsletter signup | onlinesourdough",
    description: "Your newsletter signup with onlinesourdough.",
    ...newsletterCard,
    noindex: true,
  },
} as const;

export const examples = [
  ["Spend less on software", "Paying for a whole platform just to get one report? Check whether your existing tools can produce it from the same data before you renew."],
  ["Automate routine work", "Bring the figures you check every Monday into one report. Give an agent your rules for spotting problems and ask it to flag the ones worth a closer look."],
  ["Offer something new", "If people keep asking for a second opinion, the questions you ask and the checks you run could become a paid review."],
  ["Sell your own software", "Take a spreadsheet you use with every client. Turn the calculations and your rules of thumb into an app. Try it with one client before you decide what to charge."],
] as const;

export const starterStories = [
  {
    icon: "notebook", title: "One letter, a week of posts",
    body: "I used to write the short posts first. They all started to sound the same. Now I write my Monday letter and pull a few different stories from it.",
    label: "Read the letter", href: "https://gustavonline.com/notes/uge-47-brief/",
  },
  {
    icon: "loom", title: "One plan for me and Loom",
    body: "Loom is my personal AI agent. We share a set of notes and a publishing plan. Loom drafts the posts and suggests a time. I decide what goes out.",
    label: "See my setup", href: resourcesOrigin + "/architecture/",
  },
  {
    icon: "laptop", title: "A second laptop for testing",
    body: "I asked an agent to try my plugin as a fictional client. I gave it a separate workspace on my other laptop so it could make mistakes without touching my business.",
    label: "Look inside the plugin", href: "https://github.com/onlinesourdough/OSM-plugin",
  },
] as const;

export const collaborationSteps = [
 ['Map your business','You walk me through a piece of work. We find the files you open, the numbers you trust and the decisions you still make from memory.'],
 ['Build your architecture','We connect your tools. You decide where to review the work, what an agent can do and which data and rules it can use.'],
 ['Keep it useful','You try it between sessions. When you change something, we keep the reason with it so the next person or agent can pick up where you left off.']
] as const;
