import { Link } from "@tanstack/react-router";
import { Chevron } from "../../../bakery/BakeryIcons";
import { useBakeryTheme } from "../../../bakery/ThemeContext";
import { WalkInCounter } from "../../../bakery/WalkInCounter";

export function LandingPage() {
  const { theme } = useBakeryTheme();

  return (
    <>
      <section className="hero wrap" aria-labelledby="h1">
        <h1 id="h1">
          Build what your business needs <em>for AI</em>
        </h1>
        <p className="lede" id="lede">
          I help founders and small teams use their data and context to build software, automate workflows and delegate work to AI agents.
        </p>
      </section>

      <WalkInCounter theme={theme} />

      <section className="invite wrap" aria-labelledby="invite-h">
        <div className="invite-card">
          <div className="invite-copy">
            <h2 id="invite-h">AI needs to know how your business works.</h2>
            <p>
              When you hire someone, you show them where to find the numbers, which ones to trust
              and when to ask you before acting. An AI agent needs that context too.
            </p>
            <p className="invite-sub">
              With <strong>The Onlinesourdough Method</strong>, you connect that knowledge to your data.
              The result is an AI Operating Model you own. The same rules can guide an internal tool
              you build today and an agent you bring in next month.
            </p>
          </div>
          <Link className="btn" to="/about">
            <span>Why sourdough?</span>
            <Chevron />
          </Link>
        </div>
      </section>

      <section className="about wrap" id="about" aria-labelledby="about-h">
        <div className="about-inner">
          <span className="about-frame">
            <img
              className="about-photo"
              src="/assets/gustav-orange-2x.webp"
              alt="Gustav, smiling, in a grey-brown quarter-zip against a warm orange wall"
              width={168}
              height={210}
              loading="lazy"
              decoding="async"
            />
          </span>
          <div>
            <h2 id="about-h">I’m Gustav.</h2>
            <p>
              I’ve been building online since 2022. I use my own business to try things out,
              then write about what worked, what broke and what I’d do differently.
            </p>
            <Link className="link" to="/newsletter">
              <span>Read about the newsletter</span>
              <Chevron />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
