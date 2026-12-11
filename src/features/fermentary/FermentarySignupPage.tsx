import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Chevron } from "../../bakery/BakeryIcons";
import { BrochureForm } from "../../bakery/BrochureForm";
import { FermentaryBayCanvas } from "../../bakery/FermentaryBayCanvas";
import { useBakeryTheme } from "../../bakery/ThemeContext";
import { fermentaryBrochureUrl } from "../../config/site-data";

export function FermentarySignupPage() {
  const { theme } = useBakeryTheme();
  const [done, setDone] = useState(false);

  return (
    <div className="split wrap">
      {!done ? (
        <section id="ask" aria-labelledby="h1">
          <Link className="back" to="/fermentary">
            <Chevron />
            <span>Read the full Fermentary overview</span>
          </Link>
          <h1 id="h1">Get the Fermentary brochure</h1>
          <p className="lede">
            Ongoing 1:1 sessions to build your AI Operating Model. Get the brochure with our approach, session levels,
            pricing and terms.
          </p>
          <BrochureForm idPrefix="brochure" variant="split" onDone={() => setDone(true)} />
        </section>
      ) : (
        <section className="thanks" id="done" aria-labelledby="done-h">
          <Link className="back" to="/fermentary">
            <Chevron />
            <span>Read the full Fermentary overview</span>
          </Link>
          <h1 id="done-h" tabIndex={-1}>
            Thank you. Your brochure is ready.
          </h1>
          <p className="lede" role="status">
            Taking you to the brochure in Notion. Check your inbox for the welcome email and a link back.
          </p>
          <a className="btn" href={fermentaryBrochureUrl} target="_blank" rel="noopener noreferrer">
            <span>Open the brochure in Notion</span>
            <Chevron />
            <span className="vh"> (opens in a new tab)</span>
          </a>
        </section>
      )}

      <aside className="brochure" aria-labelledby="inside-h">
        <FermentaryBayCanvas theme={theme} />
        <div className="bay">
          <h2 className="label" id="inside-h">
            The Fermentary
          </h2>
          <div className="card">
            <p className="card-meta">
              <b>03</b>
              <span>What is inside</span>
            </p>
            <ol className="inside">
              <li>
                <h3>The approach</h3>
                <p>Map, build and keep it useful.</p>
              </li>
              <li>
                <h3>How we work together</h3>
                <p>1:1 sessions and written feedback.</p>
              </li>
              <li>
                <h3>Pricing and terms</h3>
                <p>Session levels and current pricing.</p>
              </li>
            </ol>
          </div>
        </div>
      </aside>
    </div>
  );
}
