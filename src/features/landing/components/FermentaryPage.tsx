import { resourcesOrigin } from "../../../family/preview";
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
    </figure>
  );
}

export function FermentaryPage() {
  return (
    <>
      <section className="phero wrap" aria-labelledby="h1">
        <h1 id="h1">
          The Fermentary <em>1:1</em>
        </h1>
        <p className="lede">
          Bring a tool you want to build, a workflow you want to automate or a job you want to
          hand over to an AI agent. We’ll build it together.
        </p>
        <BrochureForm idPrefix="ferm-top" variant="inline" />
        <FermentaryVideo youtubeId={fermentaryPage.video.youtubeId} />
      </section>

      <div className="wrap">
        <section className="sec" aria-labelledby="why-h">
          <div className="sec-head">
            <h2 id="why-h">What would you build if AI knew your business?</h2>
          </div>
          <div className="sec-body">
            <p>
              Take a project that’s running late. A client portal can show the new delivery date.
              An automation can update the schedule. An agent can read the project notes,
              work out who’s affected and draft a revised plan for you to approve.
            </p>
            <p>
              Whether you’re building internal tools or software you’ll sell, we start with the same questions.
              Where does the data live? What does your team know that isn’t written down?
              Which decisions do you want to keep?
            </p>
            <div className="inset">
              <p>We put those sources, rules and decisions together in your AI Operating Model.
                The next time you build something, you can start from what you already know.</p>
            </div>
          </div>
        </section>

        <section className="wide" aria-labelledby="steps-h">
          <div className="wide-head">
            <h2 id="steps-h">How we build together</h2>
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
                <img className="v-light" src="/assets/bakery/step-02-light.png" width={240} height={128} alt="Three recipe trays on the bakery counter connect collaboration tools, agents and business context." loading="lazy" decoding="async" />
                <img className="v-dark" src="/assets/bakery/step-02-dark.png" width={240} height={128} alt="Three recipe trays on the bakery counter connect collaboration tools, agents and business context." loading="lazy" decoding="async" />
              </div>
              <div className="step-body">
                <p className="card-meta"><b>02</b><span>In sessions</span></p>
                <h3>Build your architecture</h3>
                <p className="card-desc">
                  We connect your tools, decide what agents can access and test the setup on a real task.
                </p>
                <a className="diagram-action" href={resourcesOrigin + "/architecture/"}>
                  See the full architecture<Chevron />
                </a>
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
                  Try the setup between sessions. Send me what didn’t work. We’ll use that to decide what
                  to change and record the reason for the next person who uses it.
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
              alt="Gustav"
              width={168}
              height={210}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="sec-body">
            <p>
              I’m Gustav. You know the business, and I help with the technical work. You don’t need to code.
              You do need time to try things between sessions.
            </p>
            <p>
              We’ll decide what to build first and test it in your own environment. The brochure
              explains how we work together, what’s included and the current terms.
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
                  Request the brochure above and fill out the short form inside it. A few lines about your
                  business and the task you have in mind are enough. We’ll agree on the details before we start.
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
            <h2 id="start-h">Get the Fermentary brochure</h2>
            <p>Read about working together, current pricing and terms. You can tell me about your project inside the brochure.</p>
          </div>
          <div className="invite-form">
            <BrochureForm idPrefix="ferm-bottom" variant="invite" />
          </div>
        </div>
      </section>
    </>
  );
}
