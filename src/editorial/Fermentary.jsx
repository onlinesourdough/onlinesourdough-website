import { useState } from "react";
import { Chevron, SocialNav } from "../bakery/BakeryIcons";
import { Architecture } from "./Architecture";
import { FermentaryVideo } from "../features/landing/components/FermentaryVideo";
import { resourcesOrigin as library } from "../family/preview";
import offer from "../config/fermentary-offer.json";
import { MapScene, LayerScene, LoopScene } from "./scenes";
import { CopyEmail } from "./copy-email";
import "./fermentary.css";

const steps = [
  [
    MapScene,
    "01",
    "Onboarding",
    "In a 60-minute kickoff, we map how your business runs, find where your data and context live and agree on a clear roadmap.",
  ],
  [
    LayerScene,
    "02",
    "Together",
    "We structure your data and context, turn recurring work into agentic systems and build tools you own directly in your accounts.",
  ],
  [
    LoopScene,
    "03",
    "On your own",
    "Test the setup in your real week between sessions. Bring back what worked and what broke so we refine it and document why.",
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
          "Hands-on architecture, agentic workflows and live building directly in your own accounts.",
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
    note: "The same architecture and tooling on every plan",
    items: [
      {
        num: "05",
        title: "Your data & context architecture",
        description:
          "Business ontology, memory buckets and rules documenting how your company actually runs.",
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
          "Cost reviews, security guardrails and partner credits on tools and compute where available.",
      },
      {
        num: "13",
        title: "Levain workspace",
        description:
          "AI-native workspace uniting Collaboration, Agent and Context layers for teams, clients and agents.",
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
    included: "Same architecture, OSM setup, Starters & early access",
  },
  "2-per-month": {
    firstMonth: "60-min onboarding + 2 × 90-min sessions (4 hrs)",
    monthly: "2 × 90-min 1:1 sessions, direct channel & shared room",
    included: "Same architecture, OSM setup, Starters & early access",
  },
  "4-per-month": {
    firstMonth: "60-min onboarding + 4 × 90-min sessions (7 hrs)",
    monthly: "4 × 90-min 1:1 sessions, direct channel & shared room",
    included: "Same architecture, OSM setup, Starters & early access",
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
      <section className="pair" id="model">
        <figure className="own-setup">
          <figcaption className="period">How data &amp; context flow</figcaption>
          <Architecture />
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
            .
          </p>
        </figure>
        <div>
          <span className="period">The three layers</span>
          <h2>Your Business Operating Model</h2>
          <p>
            A shared context system defines the limit of what agents can do. We
            structure your Context Layer over your connected tools so structured
            data, rules and decisions flow upward to your Agent Layer and into
            your Collaboration Layer.
          </p>
          <p>
            When you review work or change how something runs, those decisions
            flow back down into the Context Layer. Every person, piece of
            software and AI agent stays aligned, built entirely in your own
            accounts.
          </p>
          <a className="text-link" href={library + "/architecture/"}>
            See my own architecture <Chevron />
          </a>
        </div>
      </section>
      <section className="pair" id="osm">
        <div>
          <span className="period">Installed in your stack</span>
          <h2>
            OSM Plugin &amp; <em>MCP server</em>
          </h2>
          <p>
            You don’t start from an empty folder. We install OSM, the working
            routines behind The Onlinesourdough Method, directly into the AI
            tools and agent workflows you already use.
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
            <dt>Live MCP connection across tools</dt>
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
      <section className="pair is-reversed" id="early-access">
        <div>
          <dl
            className="examples-list"
            aria-label="Levain and personal model details"
          >
            <dt>Levain workspace (under development)</dt>
            <dd>
              An AI-native workspace uniting your Collaboration, Agent and
              Context layers in one place you can share with your team, clients
              and agents.
            </dd>
            <dt>Personal fine-tuned models (early access)</dt>
            <dd>
              Private models tuned on examples you approve for recurring roles
              like copywriting, video editing or accounting, running on
              dedicated hardware so sensitive data stays yours.
            </dd>
            <dt>Built directly on your starter</dt>
            <dd>
              Both plug straight into the Business Operating Model we build
              together, so nothing has to be rebuilt as new capabilities roll
              out.
            </dd>
          </dl>
        </div>
        <div>
          <span className="period">What’s coming next</span>
          <h2>
            Levain &amp; <em>personal models</em>
          </h2>
          <p>
            Fermentary members get early access to what I am building next:
            Levain, our upcoming workspace, and private fine-tuned models tuned
            to your voice, standards and domain.
          </p>
          <p>
            Because your data and context architecture is already structured and
            owned by you, you are ready to plug straight into private models and
            new software as they arrive.
          </p>
        </div>
      </section>
      <section className="value-stack-section" id="included">
        <div className="section-lead">
          <h2>
            Included with <em>every plan</em>
          </h2>
          <p>
            You get the same architecture, OSM setup, Starters access and early
            releases on every plan. The only difference is how many working
            sessions we sit down for each month.
          </p>
        </div>
        <div className="value-stack-shell">
          {stackGroups.map((group) => (
            <div className="stack-group" key={group.id}>
              <div className="stack-group-head">
                <span className="period">{group.heading}</span>
                <small>{group.note}</small>
              </div>
              <ol className="value-stack">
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
                      className={upcoming ? "is-upcoming" : undefined}
                    >
                      <span className="stack-num" aria-hidden="true">
                        {num}
                      </span>
                      <div className="stack-body">
                        <h3>
                          {href ? (
                            <a href={href}>
                              {title} <Chevron />
                            </a>
                          ) : (
                            title
                          )}
                        </h3>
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
                      {badge && (
                        <span
                          className={
                            upcoming ? "stack-tag is-upcoming" : "stack-tag"
                          }
                        >
                          {badge}
                        </span>
                      )}
                    </li>
                  ),
                )}
              </ol>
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
        hosting on your own accounts, and I share partner perks where available.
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

export function FermentaryPage() {
  return (
    <>
      <section className="opening">
        <FermentaryVideo />
        <h1>The Fermentary</h1>
        <p>
          We work 1:1 to turn what you know about running your business into
          your sourdough starter. Together we design your data and context
          architecture and build a Business Operating Model you own.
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
          {steps.map(([Scene, period, title, text]) => (
            <li key={period}>
              <Scene />
              <h3>
                <span className="period">{period}</span>
                {title}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <WorkingTogether />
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
