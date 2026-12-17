import { Chevron, SocialNav } from "../bakery/BakeryIcons";
import { Architecture } from "./Architecture";
import { FermentaryVideo } from "../features/landing/components/FermentaryVideo";
import offer from "../config/fermentary-offer.json";
import { MapScene, LayerScene, LoopScene } from "./scenes";
import { CopyEmail } from "./copy-email";
import "./fermentary.css";
const library = "https://resources.onlinesourdough.com";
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
      <dl className="examples-list">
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
          <h2>Your AI Operating Model</h2>
          <p>
            You get one blueprint for your business. It shows where your data
            lives, which rules guide the work and who makes each decision.
          </p>
          <p>
            We map how people, software and AI agents work together so each
            can pick up where the last left off. We build it all in your own
            accounts. You keep the tools, the data and the decisions behind
            them.
          </p>
          <a className="text-link" href={library + "/architecture/"}>
            See my own architecture <Chevron />
          </a>
        </div>
      </section>
      <section className="pair" id="resources">
        <div>
          <span className="period">Included every time</span>
          <h2>
            What’s <em>included</em>
          </h2>
          <p>
            We meet 1:1 and use The Onlinesourdough Method to build your
            starter. Between sessions, you can message me privately. I reply
            within one working day, Monday to Friday.
          </p>
          <p>
            You get the full Resources library while we work together and for
            30 days afterwards, plus early access to Levain and personal
            fine-tuned models as they roll out.
          </p>
          <a className="text-link" href={library + "/"}>
            Browse Resources <Chevron />
          </a>
        </div>
        <ul className="guide-list">
          {[
            [
              "notebook",
              "Map your business",
              "What you sell and how you deliver it",
              "onlinesourdough-method/map-your-business",
            ],
            [
              "laptop",
              "Set up OSM",
              "Connect an agent to your own workspace",
              "in-practice/osm-setup-guide",
            ],
            [
              "loom",
              "Keep it useful",
              "Review the decisions your agent relies on",
              "onlinesourdough-method/keep-it-current",
            ],
            [
              "levain",
              "Levain",
              "One workspace for your team, clients and AI agents",
            ],
            [
              "personal-model",
              "Personal fine-tuned models",
              "Models tuned to your style and judgement, hosted on my hardware",
            ],
          ].map(([icon, title, description, path]) => {
            const content = (
              <>
                <img
                  src={"/assets/bakery/" + icon + ".png"}
                  alt=""
                  width="58"
                  height="44"
                  loading="lazy"
                />
                <span>
                  <b>{title}</b>
                  <small>{description}</small>
                </span>
              </>
            );
            return (
              <li key={icon}>
                {path ? (
                  <a href={library + "/collection/" + path + "/"}>
                    {content}
                    <Chevron />
                  </a>
                ) : (
                  <div>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
const faq = [
  [
    "Is this just AI automation?",
    "No. Automation is one piece. We look at your whole business, the data behind your decisions, the tools you could replace or own and the offers or software you could build from what you already know.",
  ],
  [
    "How much time does it take each week?",
    "Set aside 90 minutes on weeks when we meet. The first month also includes a separate one-hour kickoff. Between sessions, try what we built on work you already have to do. We’ll agree on a test that fits your week.",
  ],
  [
    "What about Levain and personal fine-tuned models?",
    "You get early access to both as they roll out. Levain brings the Collaboration Layer, Agent Layer and Context Layer together in one AI-native workspace you can share with your team, clients and AI agents. We can also tune a personal model with examples you approve. I run it on my hardware for you and your agents.",
  ],
  [
    "Can you build it for me?",
    <>
      In The Fermentary we work on it together. If you have a defined project
      you want me to deliver,{" "}
      <a href="https://gustavanderson.notion.site/4336d2e17f5681cca91efe05ff16540b?pvs=105">
        tell me about it through Complete Bakes
      </a>
      .
    </>,
  ],
  [
    "How do we get started?",
    "Send me a note by email, on X or on LinkedIn. I’ll reply myself, and we’ll agree on the first piece of work, how often to meet and a start date.",
  ],
  [
    "What should I bring?",
    "A recent example. A report, the last proposal you wrote or a sketch of a product you want to test is enough.",
  ],
  [
    "Do I need to write code?",
    "No. You know how the business works. We can build together during sessions, or you can do more of the technical work yourself.",
  ],
  [
    "Can I start with one month?",
    "Yes. You can stop before the next renewal or change how often we meet.",
  ],
  [
    "Do I need to switch tools?",
    "We start with what you use today. If you switch later, the connections will need testing again.",
  ],
  [
    "Who owns the work?",
    "You do. We build in your accounts and you decide what an agent can read or change.",
  ],
  [
    "What happens if I stop?",
    "You keep the setup, the notes and the work we did together. You have another 30 days of access to Resources.",
  ],
];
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
          into your starter. Together we design your data and context
          architecture and build an AI Operating Model you own.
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
          <a href="#model">AI Operating Model</a>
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
            Choose how often we sit down together. Every session lasts 90
            minutes. Your first month includes an extra 60-minute kickoff.
          </p>
        </div>
        <ul className="prices">
          {offer.tiers.map((t, i) => (
            <li key={t.id} className={t.featured ? "featured" : ""}>
              <div>
                <h3>{t.label}</h3>
                <p>
                  {
                    [
                      "You do the building. We work through the part you’re stuck on.",
                      "We build together, then review what happened when you tried it.",
                      "We meet most weeks to build, test and bring your team into the work.",
                    ][i]
                  }
                </p>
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
      <section className="narrow questions">
        <h2>Questions before you start</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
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
