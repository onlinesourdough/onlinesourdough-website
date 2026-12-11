import { Chevron } from "../../../bakery/BakeryIcons";
import { BrochureForm } from "../../../bakery/BrochureForm";
import { fermentaryPage } from "../../../config/site-data";

const VALID_YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

export function FermentaryVideo({ youtubeId }: { youtubeId?: string }) {
  const valid = typeof youtubeId === "string" && VALID_YOUTUBE_ID.test(youtubeId);
  if (valid) {
    return (
      <figure className="phero-fig">
        <div className="video-embed">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
            title="The Fermentary: making data and AI useful in your business"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </figure>
    );
  }

  return (
    <figure className="phero-fig">
      <span className="vignette-frame">
        <img
          className="v-light"
          src="/assets/bakery/table-vignette-light.png"
          width={236}
          height={176}
          alt="A pixel illustration of a wooden table for two in the warm bakery room under a brass pendant lamp, with a laptop, two cups of coffee, a page of notes, a plate of sourdough and a plant."
          decoding="async"
        />
        <img className="v-dark" src="/assets/bakery/table-vignette-dark.png" width={236} height={176} alt="" decoding="async" />
      </span>
      <figcaption>
        <b>Video coming soon</b>A walkthrough of the approach and how we work together.
      </figcaption>
    </figure>
  );
}

export function FermentaryPage() {
  return (
    <>
      <section className="phero wrap" aria-labelledby="h1">
        <h1 id="h1">
          Build your starter <em>with me</em>
        </h1>
        <p className="lede">
          Bring a real piece of work you want to improve. In ongoing 1:1 sessions we build your AI Operating Model,
          structuring your data and context architecture so you, your team and your agents can work proactively from one
          place.
        </p>
        <BrochureForm idPrefix="ferm-top" variant="inline" />
        <FermentaryVideo youtubeId={fermentaryPage.video.youtubeId} />
      </section>

      <div className="wrap">
        <section className="sec" aria-labelledby="why-h">
          <div className="sec-head">
            <h2 id="why-h">From scattered data to shared context architecture</h2>
          </div>
          <div className="sec-body">
            <p>
              Data is what sits in your documents, messages and systems. Context is how your business actually operates:
              your priorities, decisions, standards and workflows. The old way leaves both scattered across tools and
              single-player chats, so nothing compounds. The new way brings them together into one shared context
              architecture you own. That gives you a leaner way to operate, where agents can act proactively and new
              collaborators can get up to speed fast.
            </p>
            <div className="inset">
              <p>
                Say you want a better way to follow up on customer enquiries. We start with the messages, your
                priorities and the rules you use to decide who should reply. You review what your agent prepares, we
                refine the shared context, and the same architecture powers the next workflow or teammate you bring in.
              </p>
            </div>
          </div>
        </section>

        <section className="wide" aria-labelledby="steps-h">
          <div className="wide-head">
            <h2 id="steps-h">Three steps, and then we keep going together</h2>
          </div>
          <ol className="steps">
            <li className="step-card">
              <div className="step-viz">
                <img className="v-light" src="/assets/bakery/step-01-light.png" width={240} height={128} alt="" loading="lazy" decoding="async" />
                <img className="v-dark" src="/assets/bakery/step-01-dark.png" width={240} height={128} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="step-body">
                <p className="card-meta"><b>01</b><span>Onboarding</span></p>
                <h3>Map your business</h3>
                <p className="card-desc">
                  You show me how you work today. We map where your data and context live across your tools, see what is
                  missing and agree a first roadmap.
                </p>
              </div>
            </li>
            <li className="step-card">
              <div className="step-viz">
                <img className="v-light" src="/assets/bakery/step-02-light.png" width={240} height={128} alt="" loading="lazy" decoding="async" />
                <img className="v-dark" src="/assets/bakery/step-02-dark.png" width={240} height={128} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="step-body">
                <p className="card-meta"><b>02</b><span>In sessions</span></p>
                <h3>Build your architecture</h3>
                <p className="card-desc">
                  We start from one real, useful task and build the shared data and context architecture around it: your
                  AI Operating Model, in your own environment.
                </p>
              </div>
            </li>
            <li className="step-card">
              <div className="step-viz">
                <img className="v-light" src="/assets/bakery/step-03-light.png" width={240} height={128} alt="" loading="lazy" decoding="async" />
                <img className="v-dark" src="/assets/bakery/step-03-dark.png" width={240} height={128} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="step-body">
                <p className="card-meta"><b>03</b><span>Ongoing</span></p>
                <h3>Keep it useful</h3>
                <p className="card-desc">
                  We keep going together: reviewing real output, logging decisions and running a weekly dreaming cycle,
                  then sharing it across your team so it stays free of context rot.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section className="sec" aria-labelledby="who-h">
          <div className="sec-head">
            <h2 id="who-h">You work directly with me</h2>
            <img
              className="who-portrait"
              src="/assets/gustav-orange-2x.webp"
              alt="Gustav Anderson"
              width={168}
              height={210}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="sec-body">
            <p>
              I work directly with you on the data, context architecture and agent workflows behind your business, so
              your setup becomes a real operating asset rather than isolated experiments.
            </p>
            <p>
              We build a shared understanding of how your business runs over time, and use each session for the
              architecture decisions, hands-on implementation and review that matter now. Between sessions you continue
              with Resources, the agreed roadmap and written feedback.
            </p>
          </div>
        </section>

        <section className="sec" aria-labelledby="get-h">
          <div className="sec-head">
            <h2 id="get-h">What you get</h2>
          </div>
          <div className="sec-body">
            <ul className="ticks">
              <li>Personal onboarding and an agreed roadmap</li>
              <li>Ongoing 1:1 working sessions</li>
              <li>Direct 1:1 communication in a private channel, for advice and feedback between sessions</li>
              <li>Hands-on help putting your data, context and agents to work</li>
              <li>Full access to Resources</li>
            </ul>
          </div>
        </section>

        <section className="sec" aria-labelledby="fit-h">
          <div className="sec-head">
            <h2 id="fit-h">Is it for me?</h2>
          </div>
          <div className="sec-body">
            <p>
              It is for founders and small teams who want a leaner way to run and grow, including those without a
              technical background. You bring your knowledge of the business and time between sessions.
            </p>
            <p>
              AI handles much of the technical heavy lifting. We design, build and review together, so you stay in
              control and can bring people or new agents in without starting over.
            </p>
          </div>
        </section>

        <section className="sec" aria-labelledby="faq-h">
          <div className="sec-head">
            <h2 id="faq-h">Questions before you start</h2>
          </div>
          <div className="sec-body">
            <div className="faq">
              <details>
                <summary><span>How do we get started?</span><Chevron /></summary>
                <p>
                  Read the brochure and fill out the short signup form inside it with a bit about your business, what
                  you would like help with, the tools you use and when you would like to start. We agree the session
                  level and practical arrangements in writing before onboarding, where we map your business and set the
                  first roadmap.
                </p>
              </details>
              <details>
                <summary><span>What happens between sessions?</span><Chevron /></summary>
                <p>
                  You work on the agreed next steps, with written advice and feedback from me and full access to
                  Resources.
                </p>
              </details>
              <details>
                <summary><span>Do I need to know how to code?</span><Chevron /></summary>
                <p>
                  No. AI agents can write much of the code involved. Your knowledge of the business gives that work its
                  direction. We focus on the data and context architecture behind it, and you choose how much of the
                  technical work to take on yourself.
                </p>
              </details>
              <details>
                <summary><span>Will I need to change my tools?</span><Chevron /></summary>
                <p>
                  We start with the tools and environment you already use. If you replace a system later, the setup and
                  any workflows it touches need adapting and testing. Your data and context architecture gives you
                  something durable to build on through that change. It stays in your environment, with access you
                  control.
                </p>
              </details>
              <details>
                <summary><span>Who owns the architecture?</span><Chevron /></summary>
                <p>You do. It lives in your own environment, and you decide what AI can access.</p>
              </details>
              <details>
                <summary><span>Will I need to keep working with you?</span><Chevron /></summary>
                <p>
                  The setup and notes stay with you. We build in your environment and document the work so you, your
                  team or someone you choose can continue it. Further help is your choice.
                </p>
              </details>
            </div>
          </div>
        </section>
      </div>

      <section className="invite wrap" id="brochure" aria-labelledby="start-h">
        <div className="invite-card">
          <div>
            <h2 id="start-h">Ready to build your starter?</h2>
            <p>Get the Fermentary brochure for how we work together, current session levels, pricing and terms.</p>
          </div>
          <div className="invite-form">
            <BrochureForm idPrefix="ferm-bottom" variant="invite" />
          </div>
        </div>
      </section>
    </>
  );
}
