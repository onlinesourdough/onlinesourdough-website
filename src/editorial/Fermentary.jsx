import { useState, useEffect } from "react";
import { Chevron } from "../bakery/BakeryIcons";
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
    "Pick one outcome",
    "In our 60-minute kickoff, we look at how you work today. We agree on what you want to change, how we’ll know it worked and what to try first. I put that in your roadmap.",
  ],
  [
    LayerScene,
    "02",
    "Try it together",
    "In our 90-minute sessions we open your tools, connect the right data and try a first version on real work. You decide what an agent can do and where you want it to stop.",
  ],
  [
    LoopScene,
    "03",
    "Run it on your own",
    "Between sessions you try it without me. We compare the result with your starting point, fix the parts you still have to redo and save the reasons for those changes.",
  ],
];
const examples = [
  {
    name: "Save time",
    question: "My Friday report takes all morning. Can we automate it?",
    answer:
      "Send me last Friday’s report and the three numbers you checked twice. Let’s see whether we can trace each one back to its source.",
    test: "Run both reports on Friday. Compare the numbers and time how long the review takes.",
  },
  {
    name: "Cut costs",
    question:
      "We pay for a whole platform just to approve changes. Can we drop it?",
    answer:
      "Show me the last change that needed a second opinion. Who signed off, and where would you look for that decision a month later?",
    test: "Try one approval in a tool you already pay for. Check the history and compare the cost of keeping it running.",
  },
  {
    name: "Offer a service",
    question:
      "People keep asking for help after my workshops. What could I offer them?",
    answer:
      "Let’s take the last group. Which parts of their weekly updates could an agent pull together, and which questions would you want to answer yourself?",
    test: "Offer one group a follow-up review. Find out what they’d pay for and how much of your time it takes.",
  },
];
function WorkingTogether() {
  const [chosen, select] = useState(0);
  const example = examples[chosen];
  return (
    <section id="included" className="pair">
      <div>
        <span className="period">Between sessions</span>
        <h2>
          A direct line to <em>me</em>
        </h2>
        <p>
          You can send me the spreadsheet you’re tired of fixing, a screen
          recording of an agent getting stuck or a rough idea for something
          you’d like to sell.
        </p>
        <p>
          I’ll look at the work myself. I aim to reply within two business days,
          Monday to Friday. If we need to sit down and build, we’ll do that in a
          session.
        </p>
        <div
          className="case-picker"
          role="group"
          aria-label="Choose an example"
        >
          {examples.map(({ name }, i) => (
            <button
              type="button"
              key={name}
              onClick={() => select(i)}
              aria-pressed={i === chosen}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="exchange" aria-live="polite" aria-atomic="true">
        <div className="channel">
          <b>Private 1:1 channel</b>
          <small>Example</small>
        </div>
        <div className="message">
          <span className="initial">Y</span>
          <div>
            <b>You</b>
            <p>{example.question}</p>
          </div>
        </div>
        <div className="message">
          <img
            width="34"
            height="34"
            alt=""
            src="/assets/gustav-natural-192.webp"
          />
          <div>
            <b>Gustav</b>
            <p>{example.answer}</p>
          </div>
        </div>
        <div className="test">
          <b>First thing to try</b>
          <p>{example.test}</p>
        </div>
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
          <h2>Your AI Operating Model</h2>
          <p>
            Say a client asks for a change. Your team knows which agreement
            applies, where the latest version lives and who can approve an
            exception. How would a new colleague or an AI agent find out?
          </p>
          <p>
            We write those rules in a form your team can read and your agents
            can follow. We connect them to your systems and test the permissions
            in your own accounts. You keep the setup and the decisions behind
            it.
          </p>
          <a className="text-link" href={library + "/architecture/"}>
            See my own architecture <Chevron />
          </a>
        </div>
      </section>
      <section className="pair" id="resources">
        <div>
          <span className="period">Included with every plan</span>
          <h2>
            Resources and the <em>OSM Loop</em>
          </h2>
          <p>
            We set up The Onlinesourdough Method together. At the start of a
            task your agent reads the relevant notes. When you change a
            decision, you save why. A regular review catches old rules before
            they get in the way.
          </p>
          <p>
            You get the full Resources library, including new guides, while we
            work together and for 30 days afterwards.
          </p>
          <a className="text-link" href={library + "/"}>
            Browse Resources <Chevron />
          </a>
        </div>
        <nav className="guide-list" aria-label="Guides from Resources">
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
              "Keep it current",
              "Review the decisions your agent relies on",
              "onlinesourdough-method/keep-it-current",
            ],
          ].map(([icon, title, description, path]) => (
            <a key={path} href={library + "/collection/" + path + "/"}>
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
              <Chevron />
            </a>
          ))}
        </nav>
      </section>
      <section id="local" className="local">
        <div>
          <span className="period">Optional setup</span>
          <h2>Running AI on your own hardware</h2>
          <p>
            I run local models on my ROG Flow Z13 with Pi. If you’re curious
            about doing the same, we can test a real task and compare speed,
            quality and cost before you buy anything.
          </p>
          <p>
            I’ll help you choose the hardware and set it up. We agree on the
            equipment cost separately.
          </p>
        </div>
        <div className="development">
          <span className="period">
            In development · Outside the monthly plan
          </span>
          <h3>Levain</h3>
          <p>
            I’m building a shared workspace where you, your team and your agents
            can work together with access to local AI. I’m also exploring
            hosting it for you.
          </p>
          <h3>Personal models with LoRA</h3>
          <p>
            I’m testing whether fine-tuning a model on examples you approve
            helps it follow your style and judgement more closely.
          </p>
        </div>
      </section>
    </>
  );
}
const questions = [
  "What do you do, and which tools do you use?",
  "What would you like to change over the next 60–90 days?",
  "How often would you like to meet?",
  "Anything else I should know?",
];
const faq = [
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
    "Send me an email. I’ll reply myself, and we’ll agree on the first piece of work, how often to meet and a start date.",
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
    "Yes. You can stop before the next renewal or change how often we meet. The 60–90 days are a planning horizon.",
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
  const [status, set] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => set(""), 3000);
    return () => clearTimeout(timer);
  }, [status]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(questions.join("\n\n"));
      set("Copied");
    } catch {
      set("Select the questions above to copy them.");
    }
  };
  const body = ["Hi Gustav,", ...questions].join("\n\n");
  return (
    <section id="join" className="narrow">
      <h2>How to get started</h2>
      <p>
        Tell me what you’re working on and where you’re stuck. I’ll reply with
        what I’d try first. If it feels like a fit, we’ll agree on a start date
        and how often to meet.
      </p>
      <div className="contact-actions">
        <a
          className="btn"
          href={
            "mailto:" +
            offer.contactEmail +
            "?subject=The%20Fermentary&body=" +
            encodeURIComponent(body)
          }
        >
          Write to me <Chevron />
        </a>
        <CopyEmail address={offer.contactEmail} />
      </div>
      <details>
        <summary>Prefer to copy the questions?</summary>
        <ol>
          {questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
        <button onClick={copy} type="button" aria-live="polite">
          {status || "Copy the questions"}
        </button>
      </details>
    </section>
  );
}
export function FermentaryPage() {
  return (
    <>
      <section className="opening">
        <h1>
          The Fermentary <em>1:1</em>
        </h1>
        <p>
          I work 1:1 with founders and small teams. Bring a part of your
          business you’d like to run differently or a service you’ve been
          wanting to offer. We’ll test where AI can help, using your own tools.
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
          <a href="#included">Private 1:1 channel</a>
          <a href="#plan">Your roadmap</a>
          <a href="#model">AI Operating Model</a>
          <a href="#resources">Resources &amp; OSM</a>
          <a href="#local">Local AI · Optional</a>
        </nav>
      </section>
      <WorkingTogether />
      <section className="process" id="plan">
        <div className="section-lead">
          <h2>
            Our first <em>60–90 days</em>
          </h2>
          <p>
            We plan far enough ahead to see a change in your day-to-day work.
            You can start with one month and decide from there.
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
      <Setup />
      <section id="investment">
        <div className="section-lead">
          <h2>
            Monthly <em>pricing</em>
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
          No minimum term. Prices exclude VAT, hardware, AI usage and hosting.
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
