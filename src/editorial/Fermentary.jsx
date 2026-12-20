import { useEffect, useRef, useState } from "react";
import { Chevron, SocialNav } from "../bakery/BakeryIcons";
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
    text: "I run my own business from one shared starter in Denmark: custom internal software, three websites, published guides, and workflows handling daily operations and bookkeeping while I stay in control of every decision.",
  },
  {
    label: "Paid community",
    text: "For a Danish paid community, we mapped how the business runs, built custom member-analysis software together, and handed over the full setup, code and documentation.",
    highlight: "He makes the changes himself now.",
  },
  {
    label: "Filming next",
    text: "Next, I am sitting down 1:1 with an app founder to build a Founder Starter, custom software and repeatable workflows from scratch, with a camera in the room so you can follow the whole build.",
  },
];

const fermentaryLightboxItems = [fermentaryDeskPhoto];

const steps = [
  [
    "01",
    "Show me around",
    "We spend the first hour going through your business. What takes up your week? What do you keep explaining? We pick one place to start.",
  ],
  [
    "02",
    "Build it together",
    "In our working sessions, we sit down together and build directly in your own setup. You can see how everything works and change it yourself.",
  ],
  [
    "03",
    "Try it on your own",
    "Use what we built during the week. Bring back what worked, what broke and what you ended up doing by hand anyway.",
  ],
];

const stackGroups = [
  {
    id: "collaboration",
    heading: "Working together",
    note: "Only the number of 90-minute sessions changes with your plan",
    items: [
      {
        num: "01",
        title: "60-minute onboarding & business map",
        description:
          "Map how your business runs, locate your data and context and agree on a shared roadmap.",
        badge: "When we start",
      },
      {
        num: "02",
        title: "90-minute 1:1 working sessions",
        description:
          "Hands-on architecture, agentic workflows and live building directly in your own setup.",
        badge: "1, 2 or 4 / month",
      },
      {
        num: "03",
        title: "Direct 1:1 communication",
        description:
          "Notes or screen recordings between sessions, with a personal reply within one working day.",
      },
      {
        num: "04",
        title: "Shared Fermentary learning room",
        description:
          "Exchange setups, agent patterns and real lessons openly with the other founders in the room.",
      },
    ],
  },
  {
    id: "foundation",
    heading: "What we build & install together",
    note: "The same architecture and setup on every plan",
    items: [
      {
        num: "05",
        title: "Your Founder Starter",
        description:
          "We write down how you work, how you make decisions and what you usually have to explain to someone new.",
      },
      {
        num: "06",
        title: "Your Business Operating Model",
        description:
          "One clear three-layer blueprint connecting people, software and AI agents across your company.",
        href: library + "/the-method/",
      },
      {
        num: "07",
        title: "OSM Plugin installation & updates",
        description:
          "Setup, Prime, Log and Dreaming routines installed in your stack, plus every future OSM release.",
        href: library + "/guide/osm-setup-guide/",
      },
      {
        num: "08",
        title: "OSM MCP server setup",
        description:
          "Live context across Claude Code, Codex, Cursor and custom agents via open MCP standards.",
      },
      {
        num: "09",
        title: "Agentic systems & custom workflows",
        description:
          "Turn recurring deliverables into repeatable agent workflows with clear human approval gates.",
      },
      {
        num: "10",
        title: "Full documentation & handover notes",
        description:
          "Every architectural decision, schema and workflow documented so your team owns it completely.",
      },
    ],
  },
  {
    id: "access",
    heading: "Access & early releases",
    note: "Included regardless of how many sessions you pick",
    items: [
      {
        num: "11",
        title: "Full access to Starters",
        description:
          "Every guide, setup and template at starters.onlinesourdough.com during our work and 30 days after.",
        href: library + "/",
      },
      {
        num: "12",
        title: "Partner perks & hosting guidance",
        description:
          "Cost reviews, security guardrails and partner credits on software and compute where available.",
      },
      {
        num: "13",
        title: "Levain workspace",
        description:
          "A shared workspace uniting Collaboration, Agent and Context layers for teams, clients and agents.",
        badge: "Under development",
        upcoming: true,
      },
      {
        num: "14",
        title: "Personal fine-tuned models",
        description:
          "Private models tuned on examples you approve, hosted on dedicated hardware for recurring roles.",
        badge: "Early access",
        upcoming: true,
        subitems: [
          "Copywriter",
          "Video editor",
          "Accounting",
          "Custom workflows",
        ],
      },
    ],
  },
];

const tierDetails = {
  "1-per-month": {
    firstMonth: "60-min onboarding + 1 × 90-min session (2.5 hrs)",
    monthly: "1 × 90-min 1:1 session, direct channel & shared room",
    included: "Full setup, OSM, Starters & early access",
  },
  "2-per-month": {
    firstMonth: "60-min onboarding + 2 × 90-min sessions (4 hrs)",
    monthly: "2 × 90-min 1:1 sessions, direct channel & shared room",
    included: "Full setup, OSM, Starters & early access",
  },
  "4-per-month": {
    firstMonth: "60-min onboarding + 4 × 90-min sessions (7 hrs)",
    monthly: "4 × 90-min 1:1 sessions, direct channel & shared room",
    included: "Full setup, OSM, Starters & early access",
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
          <dt>Unblock an agent or workflow fast</dt>
          <dd>
            Hit an issue with an MCP connection, a broken skill or an agent
            misreading a business rule? Drop a short screen recording and get a
            concrete fix or architecture tweak within one working day.
          </dd>
          <dt>Review architecture decisions before rollout</dt>
          <dd>
            Share a schema change, a new memory bucket or an updated permission
            boundary before rolling it out. Get direct feedback on structure and
            how to keep context clean.
          </dd>
          <dt>Learn from the shared Fermentary room</dt>
          <dd>
            See how other founders structure their Context Layer, wire up
            agentic systems and handle edge cases. Share what you build and pick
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
          <span className="period">The three layers</span>
          <h2>
            Your Business <em>Operating Model</em>
          </h2>
          <p>
            A Business Operating Model connects how your company creates value
            to the data and technology behind it: people, value streams,
            capabilities, governance, data and connected systems. Built in your
            own setup so every person, piece of software and AI agent works from
            the same truth.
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
              See my own architecture <Chevron />
            </a>
          </div>
        </figure>
      </section>
      <section className="pair" id="osm">
        <div>
          <span className="period">Installed in your stack</span>
          <h2>
            OSM Plugin &amp; <em>MCP server</em>
          </h2>
          <p>
            You do not start from an empty folder. We install OSM, the working
            routines behind The Onlinesourdough Method, directly into the
            software and agent workflows you already use.
          </p>
          <p>
            Your setup stays open and standards-based, and every future update
            to the OSM Plugin, skills and MCP server is part of our work
            together.
          </p>
          <a className="text-link" href={library + "/guide/osm-setup-guide/"}>
            Read the OSM setup guide <Chevron />
          </a>
        </div>
        <div>
          <dl
            className="examples-list"
            aria-label="OSM Plugin and MCP capabilities"
          >
            <dt>Prime &amp; Log in daily work</dt>
            <dd>
              Agents load the right business context at the start of a task
              (Prime) and record decisions and changes at real checkpoints
              (Log), so you stop repeating yourself in every new chat.
            </dd>
            <dt>Live MCP connection across your setup</dt>
            <dd>
              The OSM MCP server connects your Business Operating Model to
              Claude Code, Codex, Cursor and custom agents with clear read and
              write boundaries instead of fragile copy-paste glue.
            </dd>
            <dt>Dreaming &amp; ongoing updates</dt>
            <dd>
              Scheduled memory reviews tidy stale notes and stop context rot so
              your starter stays sharp as your business evolves.
            </dd>
          </dl>
        </div>
      </section>
      <section className="process" id="early-access">
        <div className="section-lead">
          <span className="period">What’s coming next</span>
          <h2>
            Levain &amp; <em>personal models</em>
          </h2>
          <p>
            Fermentary members get early access to what I am building next,
            plugged straight into the starter we build together.
          </p>
        </div>
        <ol>
          <li>
            <span className="period">01 · Under development</span>
            <h3>Levain workspace</h3>
            <p>
              A shared workspace uniting your Collaboration, Agent and Context
              layers in one place for your team, clients and agents.
            </p>
          </li>
          <li>
            <span className="period">02 · Early access</span>
            <h3>Personal fine-tuned models</h3>
            <p>
              Stop renting your intelligence. Run a personal model trained on
              your business and approved examples, without buying expensive
              hardware or becoming technical, keeping sensitive data private and
              lowering ongoing costs.
            </p>
          </li>
          <li>
            <span className="period">03 · Built on your starter</span>
            <h3>Ready as new capabilities arrive</h3>
            <p>
              Both connect directly to your Business Operating Model, so nothing
              has to be rebuilt as technology changes.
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
                                {title} <Chevron />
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
            Browse Starters <Chevron />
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
          What does it <em>cost?</em>
        </h2>
        <p>
          We build together on every plan. Select how often we meet below. Each
          session lasts {offer.practicalTerms[0].detail}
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
          <span className="period">Each month after</span>
          <p>{detail.monthly}</p>
        </div>
        <div>
          <span className="period">Included</span>
          <p>{detail.included}</p>
        </div>
      </div>
      <div className="investment-cta">
        <a className="btn" href="#join">
          Get started with {selectedTier.label} <Chevron />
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
        Send me an email, message me on X or LinkedIn, and tell me about your
        business.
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
          Read the stories <Chevron />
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
            Work with me <Chevron />
          </a>
          <a href="#investment">
            See pricing <Chevron />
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
            Start month to month around a real priority, and continue only while
            it pays off.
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
