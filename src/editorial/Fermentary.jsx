import { useEffect, useRef, useState } from "react";
import { SocialNav } from "../bakery/BakeryIcons";
import { Architecture } from "./Architecture";
import { FermentaryVideo } from "../features/landing/components/FermentaryVideo";
import { resourcesOrigin as library } from "../family/preview";
import offer from "../config/fermentary-offer.json";
import { CopyEmail } from "./copy-email";
import {
  StoryLightbox,
  StoryMediaTile,
  StoryPlaceholderTile,
} from "./StoryMedia";
import "./fermentary.css";

const fermentaryDeskPhoto = {
  type: "image",
  src: "/assets/letters/office-display.webp",
  alt: "Gustav's 30-inch Apple Cinema Display beside his laptop on his desk in Denmark",
  caption: "My own desk in Denmark where I run onlinesourdough.",
  disclosure: "Real photo from Gustav’s desk in Denmark",
  width: 810,
  height: 1080,
  objectPosition: "50% 60%",
};

const fermentaryLeadSlides = [
  fermentaryDeskPhoto,
  {
    type: "placeholder",
    badge: "Coming soon",
    label: "Paid community handover photos",
  },
  {
    type: "placeholder",
    badge: "Filming next",
    label: "Live 1:1 build on camera",
  },
];

const fermentaryStoryBlurbs = [
  {
    label: "My own desk",
    text: "I run my business on an online sourdough starter from my desk in Denmark: custom internal software, three websites, published guides and automated bookkeeping, while I stay in control of every decision.",
  },
  {
    label: "Paid community",
    text: "For a Danish paid community, we started with zero coding background or technical know-how. We built the data and software base together and handed everything over. Today he builds, codes and maintains both the frontend and backend with his own online sourdough starter and agentic systems.",
    highlight: "He runs and ships it himself now.",
  },
  {
    label: "Filming next",
    text: "Next, I am sitting down 1:1 with an app founder to build his own online sourdough starter, custom software and repeatable workflows from scratch, with a camera in the room so you can follow the whole build.",
  },
];

const fermentaryLightboxItems = [fermentaryDeskPhoto];

const steps = [
  [
    "01",
    "Onboarding & show me around",
    "We walk through how your business runs today, get your onboarding templates and Business Operating Model set up, and pick the first workflow to build before our next session.",
  ],
  [
    "02",
    "Build it together",
    "We sit down 1:1 and build directly inside your own setup, connecting your data, context and agents on real work so you see how everything works and can change it yourself.",
  ],
  [
    "03",
    "Test and keep it useful",
    "Use what we built during the week, try your own builds on real work and bring back what broke or felt clumsy so we tighten and expand it together in the next session.",
  ],
];

const stackGroups = [
  {
    id: "collaboration",
    heading: "Working together",
    note: "Only how often we meet changes with your plan",
    items: [
      {
        num: "01",
        title: "Onboarding & show me around",
        description:
          "Walk through your business, get set up with onboarding templates, locate your data and context and agree on what we build first.",
        badge: "When we start",
      },
      {
        num: "02",
        title: "1:1 build sessions",
        description:
          "We sit down together and actually build inside your own setup: workflows, custom software and agents working on real business tasks.",
        badge: "1, 2 or 4 / month",
      },
      {
        num: "03",
        title: "Notes and screen recordings",
        description:
          "Send notes and screen recordings in your private 1:1 channel between sessions to unblock work or review ideas, with a reply within one working day.",
      },
      {
        num: "04",
        title: "Shared Fermentary learning room",
        description:
          "See how other founders organize their setups, share what works and borrow real patterns while your own business data stays private.",
      },
    ],
  },
  {
    id: "core-setup",
    heading: "What we build & install together",
    note: "The same architecture and setup on every plan",
    items: [
      {
        num: "05",
        title: "Your Business Operating Model",
        description:
          "Set up your Business Home in your own workspace (or Levain) with the three most important layers connecting people, software and AI agents.",
        href: library + "/the-method/",
      },
      {
        num: "06",
        title: "OSM MCP & plugin",
        description:
          "Plug-and-play installation of the onlinesourdough MCP server and OSM plugin (Prime, Log, Council, Interview and Dreaming), maintained and updated for you.",
        href: library + "/guide/osm-setup-guide/",
      },
      {
        num: "07",
        title: "Your own onlinesourdough starter",
        description:
          "Capture your voice, rules, memory buckets and know-how inside your Business Home so you never start from zero again.",
      },
      {
        num: "08",
        title: "Agentic systems & custom workflows",
        description:
          "Turn recurring work and deliverables into repeatable agentic workflows with clear human approval gates.",
      },
      {
        num: "09",
        title: "Custom software & internal apps",
        description:
          "Build the focused software, dashboards or apps your business actually needs instead of duct-taping ten subscriptions together.",
      },
      {
        num: "10",
        title: "Full documentation & handover notes",
        description:
          "Every decision, structure and workflow documented cleanly so you and your team own and run every piece completely.",
      },
    ],
  },
  {
    id: "access",
    heading: "Access & early releases",
    note: "Included regardless of how often we meet",
    items: [
      {
        num: "11",
        title: "Personal fine-tuned models",
        description:
          "Private local models tuned on examples you approve, hosted on dedicated hardware for recurring roles without buying expensive gear.",
        badge: "Early access",
        upcoming: true,
        subitems: [
          "Copywriter",
          "Video editor",
          "Accounting",
          "Custom workflows",
        ],
      },
      {
        num: "12",
        title: "Full access to Starters",
        description:
          "Every guide, setup and template in the Starters library at starters.onlinesourdough.com during our work together and 30 days after.",
        href: library + "/",
      },
      {
        num: "13",
        title: "Levain shared workspace",
        description:
          "Early access to Levain, the open AI-native shared workspace being built to replace over 27 usual business subscriptions and connect your personal models.",
        badge: "Under development",
        upcoming: true,
      },
      {
        num: "14",
        title: "Partner perks & hosting guidance",
        description:
          "Cost reviews, security guardrails and partner credits on software and compute where available.",
      },
    ],
  },
];

const tierDetails = {
  "1-per-month": {
    firstMonth: "Onboarding, Business Operating Model setup & 1 build session",
    monthly: "1 × 1:1 build session, direct channel & shared room",
    included: "Full setup, OSM MCP, Starters & early access",
  },
  "2-per-month": {
    firstMonth: "Onboarding, Business Operating Model setup & 2 build sessions",
    monthly: "2 × 1:1 build sessions, direct channel & shared room",
    included: "Full setup, OSM MCP, Starters & early access",
  },
  "4-per-month": {
    firstMonth: "Onboarding, Business Operating Model setup & 4 build sessions",
    monthly: "4 × 1:1 build sessions, direct channel & shared room",
    included: "Full setup, OSM MCP, Starters & early access",
  },
};

function WorkingTogether() {
  return (
    <section id="communication" className="pair">
      <div>
        <span className="period">Between sessions</span>
        <h2>
          Private <em>communication</em> &amp; shared room
        </h2>
        <p>
          Between sessions you have a direct 1:1 channel with me. Send a note or
          a short screen recording while a problem is still in front of you.{" "}
          {offer.practicalTerms[1].detail}
        </p>
        <p>
          You also join a shared learning room with the other founders in The
          Fermentary. Your own business data stays private, while everyone swaps
          setups, agent patterns and real lessons so nobody solves the same
          problem twice.
        </p>
      </div>
      <div>
        <dl
          className="examples-list"
          aria-label="Examples from the direct channel and shared room"
        >
          <dt>Unblock yourself or your agents fast</dt>
          <dd>
            Stuck on a workflow, an agent acting strange or a setup question?
            Drop a note or a short screen recording and get a clear next step
            within one working day so you keep moving.
          </dd>
          <dt>Review ideas before you roll them out</dt>
          <dd>
            Share a change to how you organize your work, a new workflow or an
            idea you want to test. Get honest 1:1 feedback before you spend days
            building the wrong thing.
          </dd>
          <dt>Learn from each other in the shared room</dt>
          <dd>
            See how other founders organize their business, what they are
            building and what actually worked for them. Share your wins and pick
            up working patterns without starting from zero.
          </dd>
        </dl>
      </div>
    </section>
  );
}

function ArchitectureAndStack() {
  return (
    <>
      <section className="model-section" id="model">
        <div className="section-lead">
          <span className="period">The three most important layers</span>
          <h2>
            Business <em>Operating Model</em>
          </h2>
          <p>
            A Business Operating Model is a business architecture term that
            explains how your company creates value and connects your people,
            processes, data and technology in one place. It is already valuable
            when working with software, and it becomes essential in the AI
            future we are heading into, where AI agents need one shared,
            reliable picture of how your business actually works.
          </p>
        </div>
        <figure className="own-setup">
          <Architecture />
          <div className="model-foot">
            <p className="architecture-source">
              Inspired by Notion’s{" "}
              <a
                href="https://www.notion.com/a-new-shape-for-work"
                target="_blank"
                rel="noreferrer"
              >
                A New Shape for Work
              </a>{" "}
              and{" "}
              <a
                href="https://www.youtube.com/watch?v=rsRdpAdhcvU&t=215s"
                target="_blank"
                rel="noreferrer"
              >
                Talk Notion Ep. 31
              </a>
              , grounded in TOGAF Business Architecture.
            </p>
            <a className="text-link" href={library + "/architecture/"}>
              See my own architecture
            </a>
          </div>
        </figure>
      </section>
      <section className="pair" id="osm">
        <div>
          <span className="period">Plug and play</span>
          <h2>
            OSM MCP &amp; <em>plugin</em>
          </h2>
          <p>
            We are not hacking together a homemade Jarvis Iron Man markdown
            folder and trying to keep it synced in GitHub. You plug straight
            into the onlinesourdough MCP server and OSM plugin, built with the
            routines needed to actually avoid context rot in your data and
            context system.
          </p>
          <p>
            Everyone gets up and running fast. It is plug and play, open and
            standards-based, and I maintain and update it continuously so you do
            not have to think about the plumbing.
          </p>
          <a className="text-link" href={library + "/guide/osm-setup-guide/"}>
            Read the OSM setup guide
          </a>
        </div>
        <div>
          <dl
            className="examples-list"
            aria-label="OSM MCP and plugin capabilities"
          >
            <dt>Prime &amp; Log in daily work</dt>
            <dd>
              Agents load the right business context at the start of a task
              (Prime) and checkpoint real decisions and updates along the way
              (Log), so you stop repeating yourself in every new chat.
            </dd>
            <dt>Council, Interview &amp; human writing</dt>
            <dd>
              Built-in skills for asking another model for a second opinion
              (Council), thinking a plan through before building (Interview),
              and drafting prose that actually sounds like you without AI slop.
            </dd>
            <dt>Dreaming &amp; ongoing updates</dt>
            <dd>
              Scheduled memory reviews (Dreaming) tidy stale notes and stop
              context rot, while every new OSM MCP and plugin release rolls out
              to your setup automatically.
            </dd>
          </dl>
        </div>
      </section>
      <section className="process" id="early-access">
        <div className="section-lead">
          <span className="period">
            What I am working on right now and coming next when working with me
          </span>
          <h2>
            Personal models &amp; <em>Levain</em>
          </h2>
          <p>
            Fermentary members get early access to what I am building next:
            local personal models and a shared workspace called Levain (the
            French word for sourdough, yes, I committed to the bit), plugged
            straight into your starter.
          </p>
        </div>
        <ol>
          <li>
            <span className="period">01 · Early access</span>
            <h3>Local personal models</h3>
            <p>
              Stop renting your intelligence. Run personal fine-tuned models
              trained on your business and approved examples without buying
              expensive hardware or becoming technical, keeping sensitive data
              private and lowering ongoing costs.
            </p>
          </li>
          <li>
            <span className="period">02 · Under development</span>
            <h3>Levain shared workspace</h3>
            <p>
              Early access to Levain, an open, AI-native shared workspace
              bringing team chat, docs, email, tasks, CRM and shared AI memory
              into one place, replacing over 27 usual business subscriptions and
              expenses.
            </p>
          </li>
          <li>
            <span className="period">03 · Connected to your starter</span>
            <h3>Everything connected as it arrives</h3>
            <p>
              Your personal models and Levain plug directly into your Business
              Operating Model, so you will be able to use your own models across
              one shared workspace without rebuilding as technology changes.
            </p>
          </li>
        </ol>
      </section>
      <section className="value-stack-section" id="included">
        <div className="section-lead">
          <h2>
            Included with <em>every plan</em>
          </h2>
          <p>
            Everything we build and set up is included on every plan. You only
            choose how often we meet each month.
          </p>
        </div>
        <div className="included-pillars">
          {stackGroups.map((group) => (
            <div className="stack-group" key={group.id}>
              <div className="stack-group-head">
                <span className="period">{group.heading}</span>
                <p>{group.note}</p>
              </div>
              <ul className="value-stack" role="list">
                {group.items.map(
                  ({
                    num,
                    title,
                    description,
                    badge,
                    upcoming,
                    href,
                    subitems,
                  }) => (
                    <li
                      key={num}
                      className={
                        upcoming ? "stack-item is-upcoming" : "stack-item"
                      }
                    >
                      <div className="stack-body">
                        <div className="stack-title-row">
                          <h3>
                            {href ? (
                              <a href={href}>
                                {title}
                              </a>
                            ) : (
                              title
                            )}
                          </h3>
                          {badge && (
                            <span
                              className={
                                upcoming ? "stack-tag is-upcoming" : "stack-tag"
                              }
                            >
                              {badge}
                            </span>
                          )}
                        </div>
                        <p>{description}</p>
                        {subitems && (
                          <ul
                            className="stack-subtags"
                            aria-label={title + " roles"}
                          >
                            {subitems.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="value-stack-foot">
          <a className="text-link" href={library + "/"}>
            Browse Starters
          </a>
        </div>
      </section>
    </>
  );
}

function PricingSection() {
  const [selectedId, setSelectedId] = useState("2-per-month");
  const selectedTier =
    offer.tiers.find((t) => t.id === selectedId) ?? offer.tiers[1];
  const detail = tierDetails[selectedTier.id];

  return (
    <section id="investment">
      <div className="section-lead">
        <h2>
          What is the <em>investment?</em>
        </h2>
        <p>
          We build together on every plan. Pick the rhythm that fits your
          business right now.
        </p>
      </div>
      <ul className="prices" role="list">
        {offer.tiers.map((t) => {
          const isSelected = t.id === selectedTier.id;
          return (
            <li key={t.id} className={isSelected ? "featured" : ""}>
              <button
                type="button"
                className="price-card"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(t.id)}
              >
                <div className="price-top">
                  <strong>{t.usd}</strong>
                  <small>{t.dkk} / month</small>
                </div>
                <div className="price-copy">
                  <h3>{t.label}</h3>
                  <p>{t.summary}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="pace-preview" aria-live="polite">
        <div>
          <span className="period">First month</span>
          <p>{detail.firstMonth}</p>
        </div>
        <div>
          <span className="period">Every month</span>
          <p>{detail.monthly}</p>
        </div>
        <a className="pace-preview-link" href="#included">
          <span className="period">Always included</span>
          <p>{detail.included}</p>
        </a>
      </div>
      <div className="investment-cta">
        <a className="btn" href="#join">
          Get started with {selectedTier.label}
        </a>
      </div>
      <p className="terms">
        No minimum term. Prices exclude VAT. You pay separately for AI usage and
        hosting directly with your providers, and I share partner perks where
        available.
      </p>
      <details>
        <summary>Payment, rescheduling and other costs</summary>
        {offer.practicalTerms.slice(2).map((t) => (
          <p key={t.label}>
            <b>{t.label}</b>
            <br />
            {t.detail}
          </p>
        ))}
      </details>
    </section>
  );
}

function Contact() {
  return (
    <section id="join" className="narrow">
      <h2>How to get started</h2>
      <p>
        You do not need a finished plan. Send me an email or message me on X or
        LinkedIn, and tell me what feels messy in your business right now.
      </p>
      <div className="contact-actions">
        <CopyEmail address={offer.contactEmail} />
        <SocialNav contact />
      </div>
    </section>
  );
}

function FermentaryStoriesSection() {
  const [active, setActive] = useState(null);
  const [leadIdx, setLeadIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (active !== null || paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const t1 = window.setInterval(
      () => setLeadIdx((i) => (i + 1) % fermentaryLeadSlides.length),
      9500,
    );
    return () => {
      window.clearInterval(t1);
    };
  }, [active, paused]);

  const openLightbox = (lightboxIndex, triggerEl) => {
    returnFocusRef.current = triggerEl;
    setActive(lightboxIndex);
  };

  const currentLead = fermentaryLeadSlides[leadIdx];

  return (
    <section
      className="fermentary-story"
      id="stories"
      aria-labelledby="fermentary-story-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="fs-gallery">
        {currentLead.type === "image" ? (
          <StoryMediaTile
            item={currentLead}
            className="fs-conversation"
            lightboxOpen={active !== null}
            onOpen={(triggerEl) => openLightbox(0, triggerEl)}
          />
        ) : (
          <StoryPlaceholderTile
            badge={currentLead.badge}
            label={currentLead.label}
            className="fs-conversation"
          />
        )}

        <div className="fs-pair">
          <StoryPlaceholderTile
            badge="Coming soon"
            label="Working session notes"
            className="fs-notebook"
          />
          <StoryPlaceholderTile
            badge="Coming soon"
            label="Walkthrough clips"
            className="fs-typing"
          />
        </div>

        <p className="fs-note">
          My desk in Denmark. Session photos and walkthrough clips coming soon.
        </p>
      </div>

      <div className="fs-copy">
        <h2 id="fermentary-story-title">
          What working <em>together</em> looks like
        </h2>
        <div
          className="fs-tabs"
          role="tablist"
          aria-label="Founder stories preview"
        >
          {fermentaryStoryBlurbs.map((blurb, i) => (
            <button
              key={blurb.label}
              type="button"
              role="tab"
              aria-selected={i === leadIdx}
              className={i === leadIdx ? "is-active" : undefined}
              onClick={() => setLeadIdx(i)}
            >
              {blurb.label}
            </button>
          ))}
        </div>
        <div className="fs-blurb-stack">
          {fermentaryStoryBlurbs.map((blurb, i) => (
            <p
              key={blurb.label}
              className={
                i === leadIdx ? "fs-blurb is-active" : "fs-blurb is-inactive"
              }
              aria-hidden={i !== leadIdx}
            >
              {blurb.text}
              {blurb.highlight && (
                <>
                  {" "}
                  <strong>{blurb.highlight}</strong>
                </>
              )}
            </p>
          ))}
        </div>
        <a className="btn" href="/stories/">
          Read the stories
        </a>
      </div>

      <StoryLightbox
        items={fermentaryLightboxItems}
        activeIndex={active}
        onClose={() => setActive(null)}
        onSelect={setActive}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}

export function FermentaryPage() {
  return (
    <>
      <section className="opening">
        <FermentaryVideo />
        <h1>The Fermentary</h1>
        <p>
          We work 1:1 on your business. You show me how you do things today, and
          together we figure out what we can simplify, how modern technology and
          AI can help and what is worth building ourselves.
        </p>
        <div className="actions">
          <a className="btn" href="#join">
            Work with me
          </a>
          <a href="#investment">
            See pricing
          </a>
        </div>
        <nav className="topics" aria-label="Explore the collaboration">
          <a href="#plan">How we work</a>
          <a href="#communication">Communication</a>
          <a href="#stories">Stories</a>
          <a href="#model">Operating Model</a>
          <a href="#osm">OSM &amp; MCP</a>
          <a href="#early-access">Early access</a>
          <a href="#included">Included</a>
          <a href="#investment">Pricing</a>
        </nav>
      </section>
      <section className="process" id="plan">
        <div className="section-lead">
          <h2>
            How we <em>work</em>
          </h2>
          <p>
            We start with your business as it actually runs today, build
            directly in your own setup and continue month to month only for as
            long as it is useful.
          </p>
        </div>
        <ol>
          {steps.map(([period, title, text]) => (
            <li key={period}>
              <span className="period">{period}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <WorkingTogether />
      <FermentaryStoriesSection />
      <ArchitectureAndStack />
      <PricingSection />
      <Contact />
      <section className="narrow questions" id="faq">
        <h2>Questions before you start</h2>
        {offer.faqs.map(({ question, answer, linkLabel, linkUrl }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>
              {answer}
              {linkUrl && (
                <>
                  {" "}
                  <a href={linkUrl}>{linkLabel}</a>.
                </>
              )}
            </p>
          </details>
        ))}
        <p className="another">
          Still have a question?{" "}
          <a href={"mailto:" + offer.contactEmail}>{offer.contactEmail}</a>
        </p>
      </section>
    </>
  );
}
