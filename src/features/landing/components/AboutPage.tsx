import { resourcesOrigin } from "../../../family/preview";
import { Link } from "@tanstack/react-router";
import { gustavPortrait } from "../../../config/site-data";
import { Chevron } from "../../../bakery/BakeryIcons";

export function AboutPage() {
  return (
    <>
      <section className="phero wrap" aria-labelledby="h1">
        <h1 id="h1">Why <em>sourdough?</em></h1>
        <p className="lede">I’m Gustav. I help founders and small teams build software and AI agents around the way their business works.</p>
      </section>

      <div className="wrap">
        <section className="sec" aria-labelledby="story-h">
          <div className="sec-head">
            <h2 id="story-h">It started at home</h2>
            <img className="who-portrait" src={gustavPortrait} alt="Gustav" width={168} height={210} />
          </div>
          <div className="sec-body">
            <p>My girlfriend bakes the best sourdough bread. I love the bread, but the part I borrowed for my work is the starter. You keep a little from one bake for the next.</p>
            <p>I’ve been building online since 2022. One problem with a useful AI chat is how much you have to explain again in the next one.</p>
            <p>My starter is what I keep from one project for the next. When I change an offer, for example, I save the new terms and why I changed them. The next time I draft a proposal, I have both.</p>
          </div>
        </section>
        <section className="sec" aria-labelledby="method-h">
          <div className="sec-head"><h2 id="method-h">The Onlinesourdough Method</h2></div>
          <div className="sec-body">
            <p>Start with one task. Find the information you rely on, write down the decisions behind it and check what AI produces against your own work.</p>
            <p>That’s how I build my Business Operating Model. My invoicing software holds the numbers. I keep the rules for when to send a reminder and when to call someone myself. I can use those rules to automate reminders or delegate follow-ups to an agent.</p>
            <a className="link" href={resourcesOrigin + "/the-method/"}>Try the method <Chevron /></a>
          </div>
        </section>
      </div>

      <section className="invite cross wrap" aria-labelledby="start-h">
        <div className="invite-card">
          <div>
            <h2 id="start-h">Want to work on a task together?</h2>
            <p>
              In The Fermentary, we work side by side in your own tools
              and test the result on work you know well.
            </p>
            <Link className="btn" to="/fermentary">
              <span>Explore The Fermentary</span>
              <Chevron />
            </Link>
          </div>
          <span className="vignette-frame">
            <img className="v-light" src="/assets/bakery/table-vignette-light.png" width={236} height={176} alt="" loading="lazy" decoding="async" />
            <img className="v-dark" src="/assets/bakery/table-vignette-dark.png" width={236} height={176} alt="" loading="lazy" decoding="async" />
          </span>
        </div>
      </section>
    </>
  );
}
