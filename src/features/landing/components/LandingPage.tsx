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
          For founders and small teams.
          <br className="ph" /> Put your data and context in one place you own,{" "}
          <span className="nb">ready to put to work.</span>
        </p>
      </section>

      <WalkInCounter theme={theme} />

      <section className="invite wrap" aria-labelledby="invite-h">
        <div className="invite-card">
          <div className="invite-copy">
            <h2 id="invite-h">Stop starting from zero. Own the starter.</h2>
            <p>
              <strong>The old way:</strong> scattered tools and one-off chats where nothing compounds.{" "}
              <strong>The new way:</strong> one shared data and context architecture you own, built for you, your team
              and your agents.
            </p>
            <p className="invite-sub">
              <strong>The Onlinesourdough Method</strong> is how you build your AI Operating Model and{" "}
              <span className="nb">avoid context rot.</span>
            </p>
          </div>
          <Link className="btn" to="/fermentary">
            <span>Build it with me</span>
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
            <h2 id="about-h">Small on purpose.</h2>
            <p>
              I have been building online since 2022, with AI in my hands from the start. Along the way a different way
              of working took shape: staying small, building the right data and context architecture once, and running
              the whole business from it rather than adding layers. I share what works in my newsletter. If a simpler
              setup does the job, <span className="nb">I say so.</span>
            </p>
            <a className="link" href="https://gustavonline.com" target="_blank" rel="noopener noreferrer">
              <span>More on gustavonline</span>
              <Chevron />
              <span className="vh"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
