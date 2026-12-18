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
    "Our first session",
    "In our 60-minute kickoff, we map how your business works, choose one change that matters to you and agree on how to test it.",
  ],
  [
    LayerScene,
    "02",
    "Build together",
    "We structure your data and context, write down the rules behind your work and build tools you own. Together we decide where AI agents fit in.",
  ],
  [
    LoopScene,
    "03",
    "Run it on your own",
    "Try the setup on your own between sessions. Bring back what didn’t work. We’ll adjust it and record why, so you can keep improving it yourself.",
  ],
];

function WorkingTogether() {
  return (
    <section id="included" className="pair">
      <div>
        <span className="period">Between sessions</span>
        <h2>
          Private <em>communication</em>
        </h2>
        <p>
          Send me a note or a short screen recording while the problem is still
          in front of you. I’ll look at it myself and suggest what to try next.
        </p>
        <p>{offer.practicalTerms[1].detail}</p>
      </div>
      <div>
        <span className="period" id="work-label">What we work on</span>
        <dl className="examples-list" aria-labelledby="work-label">
          <dt>Shape your data and context architecture</dt>
          <dd>
            Decide which systems your team can trust for each figure, which
            decisions belong in your starter and how everyone stays up to date.
          </dd>
          <dt>Turn recurring deliverables into systems</dt>
          <dd>
            Turn work you deliver every week into a reusable agentic system.
            Set the rules for each step and decide who approves the result.
          </dd>
          <dt>Keep your starter ready for what comes next</dt>
          <dd>
            Step back from daily operations, simplify how the business runs and
            build an architecture ready for new offers, tools or personal models.
          </dd>
        </dl>
      </div>
    </section>
  );
}

function Setup() {
  return (
    <>
      <section className="pair" id="model">
        <figure className="own-setup">
          <figcaption className="period">
            An example from my own business
          </figcaption>
          <Architecture />
        </figure>
        <div>
          <span className="period">What you keep</span>
          <h2>Your Business Operating Model</h2>
          <p>
            You get one clear blueprint for how your business runs. It shows
            where your data lives, which rules guide the work and who makes
            each decision.
          </p>
          <p>
            We map how your people, processes, software and AI agents work
            together so each can pick up where the last left off. We build it
            all in your own accounts. You keep the tools, the data and the
            decisions behind them.
          </p>
          <a className="text-link" href={library + "/architecture/"}>
            See my own architecture <Chevron />
          </a>
        </div>
      </section>
      <section className="value-stack-section" id="resources">
        <div className="section-lead">
          <span className="period">Available with every plan</span>
          <h2>
            What’s <em>included</em>
          </h2>
          <p>
            Every plan includes the full 1:1 collaboration, hands-on
            architecture work and ongoing access to the method, tools and
            updates.
          </p>
        </div>
        <ol className="value-stack">
          {[
            [
              "01",
              "60-minute onboarding & business map",
              "We map how your business runs, where your data and context live and leave with a shared roadmap.",
              "Included",
            ],
            [
              "02",
              "90-minute 1:1 working sessions",
              "Hands-on architecture, software, AI agent workflows and testing directly in your own tools and accounts.",
              "Included",
            ],
            [
              "03",
              "Direct private communication",
              "Message me or send a quick screen recording between sessions. I reply personally within one working day, Monday to Friday.",
              "Included",
            ],
            [
              "04",
              "Your Business Operating Model & starter",
              "A documented data and context architecture, memory buckets and reusable agent rules built in your own accounts that you own and keep.",
              "Included",
              library + "/the-method/",
            ],
            [
              "05",
              "OSM Plugin & MCP server setup",
              "Installed and configured in your AI tools and agent workflows, including every future update to The Onlinesourdough Method.",
              "Included",
              library + "/guide/osm-setup-guide/",
            ],
            [
              "06",
              "Full access to Starters",
              "Every guide, setup, workflow and template at starters.onlinesourdough.com throughout our work and for 30 days afterwards.",
              "Included",
              library + "/",
            ],
            [
              "07",
              "Levain workspace",
              "Early access to the AI-native workspace uniting your Collaboration, Agent and Context layers for your team, clients and AI agents.",
              "Early access",
            ],
            [
              "08",
              "Personal fine-tuned models",
              "Early access to private AI models tuned to your voice, standards and judgement, hosted on dedicated hardware.",
              "Early access",
            ],
          ].map(([num, title, description, status, href]) => (
            <li
              key={num}
              className={status === "Early access" ? "is-upcoming" : undefined}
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
              </div>
              <span
                className={
                  status === "Early access"
                    ? "stack-tag is-upcoming"
                    : "stack-tag"
                }
              >
                {status}
              </span>
            </li>
          ))}
        </ol>
        <div className="value-stack-foot">
          <a className="text-link" href={library + "/"}>
            Browse Starters <Chevron />
          </a>
        </div>
      </section>
    </>
  );
}
function Contact() {
  return (
    <section id="join" className="narrow">
      <h2>How to get started</h2>
      <p>
        Send me a note by email, on X or on LinkedIn. Mention The Fermentary and
        tell me a bit about your business.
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
        <h1>The Fermentary</h1>
        <p>
          We work 1:1 to turn what you know about running your business
          into your sourdough starter. Together we design your data and context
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
        <FermentaryVideo />
        <nav className="topics" aria-label="Explore the collaboration">
          <a href="#plan">How we work</a>
          <a href="#included">Private communication</a>
          <a href="#model">Operating Model</a>
          <a href="#resources">What’s included</a>
          <a href="#investment">Pricing</a>
        </nav>
      </section>
      <section className="process" id="plan">
        <div className="section-lead">
          <h2>
            From our first <em>session</em>
          </h2>
          <p>You can start with one month and decide from there.</p>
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
      <Setup />
      <section id="investment">
        <div className="section-lead">
          <h2>
            What does it <em>cost?</em>
          </h2>
          <p>
            Choose how often we sit down together. Each session lasts {offer.practicalTerms[0].detail}
          </p>
        </div>
        <ul className="prices">
          {offer.tiers.map((t) => (
            <li key={t.id} className={t.featured ? "featured" : ""}>
              <div>
                <h3>{t.label}</h3>
                <p>{t.summary}</p>
              </div>
              <div>
                <strong>{t.usd}</strong>
                <small>{t.dkk}</small>
              </div>
            </li>
          ))}
        </ul>
        <p className="terms">
          No minimum term. Prices exclude VAT. You pay separately for AI usage
          and hosting on your own accounts, and I share partner perks where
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
      <Contact />
      <section className="narrow questions" id="faq">
        <h2>Questions before you start</h2>
        {offer.faqs.map(({ question, answer, linkLabel, linkUrl }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>
              {answer}
              {linkUrl && (
                <>{" "}<a href={linkUrl}>{linkLabel}</a>.</>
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
