import { useEffect, useRef, useState } from "react";
import { NewsletterForm } from "../../../family/NewsletterPage";
import { localReview } from "../../../family/preview";
import { WalkInCounter } from "../../../bakery/WalkInCounter";
import { Studio } from "../../../bakery/Studio";
import { useBakeryTheme } from "../../../bakery/ThemeContext";
import { media } from "../../../editorial/media";
import "./onepage.css";
import "./editorial.css";

export function LandingPage() {
  const { theme } = useBakeryTheme();
  const [subscribed, setSubscribed] = useState(false);
  const [active, setActive] = useState(0);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    function update() {
      window.clearInterval(timer);
      if (motion.matches) setActive(0);
      else if (visible && !document.hidden)
        timer = window.setInterval(() => setActive((n) => (n + 1) % 4), 5700);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (hero.current) observer.observe(hero.current);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  return (
    <>
      <section
        ref={hero}
        className="hero wrap"
        aria-labelledby="h1"
        data-layout="a"
        data-live="1"
      >
        <Studio />
        <div className="hero-title">
          <h1 id="h1" aria-label="Make more time for the work you love.">
            <span className="lines">
              <span className={active === 0 ? "line active" : "line"}>
                Make more time for{" "}
                <span className="finish">
                  the <em>work you love.</em>
                </span>
              </span>
              <span className={active === 1 ? "line active" : "line"}>
                Cut software costs{" "}
                <span className="finish">
                  with <em>tools you own.</em>
                </span>
              </span>
              <span className={active === 2 ? "line active" : "line"}>
                Turn what you know{" "}
                <span className="finish">
                  into <em>a new offer.</em>
                </span>
              </span>
              <span className={active === 3 ? "line active" : "line"}>
                Build a business{" "}
                <span className="finish">
                  you <em>love running.</em>
                </span>
              </span>
            </span>
          </h1>
          <a
            className="hero-portrait"
            href="#about"
            aria-label="About Gustav Anderson"
          >
            <img
              src="/assets/gustav-natural-480.webp"
              width="96"
              height="96"
              alt="Gustav Anderson"
            />
          </a>
        </div>
        <p className="lede">
          You bring your business, your ideas and the things you haven’t quite
          figured out yet. In The Fermentary, we work 1:1 to rethink how people,
          software and AI agents work together in your business.
        </p>
        <div className="actions">
          <a className="btn" href="/fermentary/">
            Work with me 1:1
          </a>
          <a className="plain" href="#start">
            Explore
          </a>
        </div>
      </section>
      <div className="wrap">
        <section className="about" id="about">
          <div className="prose">
            <h2>
              Hey, I’m <em>Gustav.</em>
            </h2>
            <p>
              I live in Denmark with my family. I’m a dad of two and I study IT
              architecture. When I was 12, I was already messing with our router
              so my friends could join my Minecraft server. If my dad wasn’t
              home to help, there was always Google.
            </p>
            <p>
              In 2022 I wanted to build a big IT consultancy. These days I’m
              much more curious about{" "}
              <strong>how far I can take a small business.</strong>
            </p>
            <p>
              I recently drove two hours to pick up this 30-inch Apple Cinema
              Display for 300 kroner. It’s on my desk at the office now.
            </p>
          </div>
          <figure>
            <img
              src="/assets/letters/office-display.webp"
              alt="My Apple Cinema Display beside my laptop, with a neon planet on the office wall"
              width="810"
              height="1080"
              loading="lazy"
            />
            <figcaption>Very heavy. Worth the drive.</figcaption>
          </figure>
        </section>
        <section id="method" className="sec" aria-labelledby="method-h">
          <div className="prose">
            <h2 id="method-h">
              Rent the oven. Own the <em>starter.</em>
            </h2>
            <p>
              At home, my girlfriend bakes sourdough. She feeds her starter with
              flour and water, uses some in the dough and keeps the rest{" "}
              <strong>for the next bake.</strong>
            </p>
            <p>
              Watching her do that made me wonder what I was keeping from all
              those hours at my desk.
            </p>
            <p>
              Take that monitor. I can give an AI agent the photo, the price and
              the length of the drive. That’s the <strong>data.</strong> It
              might still open a post with “I upgraded my office setup.”
            </p>
            <p>
              I’d start with the two-hour drive for a 300-kroner monitor. That’s
              the part I’d tell a friend first.
            </p>
            <p>
              So I save both versions and a note about why I changed the
              opening. That’s <strong>context.</strong> Next time I sit down to
              write, my agent has a real example of what sounds like me.
            </p>
            <p>
              Those notes, examples and decisions are my{" "}
              <strong>starter.</strong> The AI model is the oven. I can switch
              ovens and take my starter with me.
            </p>
            <a
              className="ink-link"
              href="https://resources.onlinesourdough.com/the-method/"
            >
              The Onlinesourdough Method
            </a>
          </div>
        </section>
        <section
          className="examples"
          id="inside"
          aria-labelledby="stories-title"
        >
          <h2 id="stories-title">
            How I use my <em>starter</em>
          </h2>
          <div className="stories">
            <article>
              <img
                src="/assets/bakery/notebook.png"
                alt=""
                width="68"
                height="48"
                loading="lazy"
              />
              <h3>The letter comes first</h3>
              <p>
                On Mondays I write about the whole week. When I sit down to
                write a short post, I have the details in front of me.
              </p>
              <a className="ink-link" href="#newsletter">
                Get the next letter
              </a>
            </article>
            <article>
              <img
                src="/assets/bakery/loom.png"
                alt=""
                width="68"
                height="48"
                loading="lazy"
              />
              <h3>One plan for me and Loom</h3>
              <p>
                Loom reads the same notes I do, drafts posts and suggests when
                to share them. We both use the same plan in Notion. I decide
                what goes out.
              </p>
              <a
                className="ink-link"
                href="https://resources.onlinesourdough.com/guide/agentic-systems/"
              >
                How agentic systems work
              </a>
            </article>
            <article>
              <img
                src="/assets/bakery/laptop.png"
                alt=""
                width="68"
                height="48"
                loading="lazy"
              />
              <h3>A client I made up</h3>
              <p>
                To test my plugin, I gave an agent its own workspace on a second
                laptop and asked it to try the setup as a new client. It could
                break things without touching my business.
              </p>
              <a
                className="ink-link"
                href="https://github.com/onlinesourdough/OSM-plugin"
              >
                Look inside the plugin
              </a>
            </article>
          </div>
        </section>
        <section
          className="possibilities"
          id="build"
          aria-labelledby="outcomes-title"
        >
          <h2 id="outcomes-title">
            How would you use <em>your starter?</em>
          </h2>
          <div className="outcomes">
            <article>
              <h3>Get a morning back</h3>
              <p>
                If you spend Friday morning pulling numbers from three places,
                we could automate the report. You’d open it over coffee and see
                what needs your attention.
              </p>
            </article>
            <article>
              <h3>Spend less on software</h3>
              <p>
                You pay for a whole platform to use one feature. We can work out
                what it would cost to make a small tool of your own, including
                the time it takes to look after it.
              </p>
            </article>
            <article>
              <h3>Try a new way to earn</h3>
              <p>
                You’ve spent years refining a spreadsheet you use with clients.
                Could it become a small app they’d pay to use on their own?
              </p>
            </article>
            <article>
              <h3>Hand over the work</h3>
              <p>
                If you love filming but put off editing, a few clips and notes
                on your favourite cuts can help an editor or an AI agent take
                the first pass.
              </p>
            </article>
          </div>
        </section>
        <section className="reading" aria-labelledby="reading-title">
          <h2 id="reading-title">
            From my <em>messy desk</em>
          </h2>
          <p className="section-note">
            A little of what I’ve shared and what I’m working on next.
          </p>
          <div className="reading-links">
            <a hrefLang="da" href={media[0].link}>
              <span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="4"></rect>
                  <path
                    fill="white"
                    d="M5 10h3v9H5zm1.5-5a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 1 1 0-3.2M10 10h3v1.2C15 8.6 19 9 19 14v5h-3v-4.8c0-2.6-3-2.6-3 0V19h-3z"
                  ></path>
                </svg>
                LinkedIn · Danish
              </span>
              <strong>{media[0].title}</strong>
              <small>{media[0].action}</small>
            </a>
            <a href={media[1].link}>
              <span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    className="x-logo"
                    d="M2 3h6.3L22 21h-6.3zM5.2 4.6l11.3 14.8h2.3L7.5 4.6z"
                    fillRule="evenodd"
                  ></path>
                  <path className="x-logo" d="M19 3h2.5L5 21H2.5z"></path>
                </svg>
                X · English
              </span>
              <strong>{media[1].title}</strong>
              <small>{media[1].action}</small>
            </a>
            <a href={media[2].link}>
              <span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <rect
                    className="yt-logo"
                    x="1"
                    y="4"
                    width="22"
                    height="16"
                    rx="5"
                  ></rect>
                  <path fill="white" d="M10 8v8l6-4z"></path>
                </svg>
                YouTube · In the works
              </span>
              <strong>{media[2].title}</strong>
              <small>{media[2].action}</small>
            </a>
          </div>
        </section>
        <div className="monday-letter">
          <figure>
            <img
              src="/assets/letters/forest-walk.jpg"
              alt="A walker with a backpack follows a boardwalk through a sunlit forest"
              width="1500"
              height="2000"
              loading="lazy"
            />
            <figcaption>
              I love working at that old monitor. I also want more time out
              here.
            </figcaption>
          </figure>

          <article className="personal-letter" id="letter">
            <h2>What a time to run a small business.</h2>
            <p>
              In 2022 I wanted to build a big IT consultancy. These days I’m
              much more curious about how much you can do on your own.
            </p>
            <p>
              You can sit down with an AI agent after breakfast and try out an
              idea for a piece of software you used to need a whole team to
              build.
            </p>
            <p>
              That’s made me look at the data in a small business differently.
              Take the online shop I ran with my friend Victor. We sold phone
              cases. We also had a deal with a recycling company so people could
              send their old cases back.
            </p>
            <p>
              Now imagine asking an agent to answer a customer who wants to know
              what to do with their old case. Where would it find that
              agreement? Would it know if it still applied?
            </p>
            <p>
              That’s the part I love working on. You already know so much about
              your business. I want to help you put that knowledge to work.
            </p>
            <p>Gustav</p>
          </article>
        </div>
      </div>
      <div className="menu-title wrap">
        <h2 id="start">
          Four ways to get <em>started</em>
        </h2>
        <p className="section-note">
          You can follow along at your own pace or work with me directly.
        </p>
      </div>
      <div className="open-shop">
        <WalkInCounter theme={theme} />
      </div>
      <section id="newsletter" className="invite">
        <div className="invite-card">
          <div className="invite-copy">
            <div className="mail-heading">
              <svg
                viewBox="0 0 11 8"
                width="44"
                height="32"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="0.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="1.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="2.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="3.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="4.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="5.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="6.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="7.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="8.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="9.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="0.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="1.09" width=".82" height=".82"></rect>
                <rect x="1.09" y="1.09" width=".82" height=".82"></rect>
                <rect x="9.09" y="1.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="1.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="2.09" width=".82" height=".82"></rect>
                <rect x="2.09" y="2.09" width=".82" height=".82"></rect>
                <rect x="8.09" y="2.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="2.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="3.09" width=".82" height=".82"></rect>
                <rect x="3.09" y="3.09" width=".82" height=".82"></rect>
                <rect x="7.09" y="3.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="3.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="4.09" width=".82" height=".82"></rect>
                <rect x="4.09" y="4.09" width=".82" height=".82"></rect>
                <rect x="5.09" y="4.09" width=".82" height=".82"></rect>
                <rect x="6.09" y="4.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="4.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="5.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="5.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="6.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="6.09" width=".82" height=".82"></rect>
                <rect x="0.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="1.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="2.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="3.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="4.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="5.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="6.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="7.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="8.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="9.09" y="7.09" width=".82" height=".82"></rect>
                <rect x="10.09" y="7.09" width=".82" height=".82"></rect>
              </svg>
              <h2>
                A letter every <em>Monday.</em>
              </h2>
            </div>
            <p>
              I write about running my business with AI, and life away from my
              desk.{" "}
              <a href="https://gustavonline.com/newsletter/">
                Browse the letters
              </a>
            </p>
          </div>
          <div className="invite-form">
            {subscribed ? (
              <p className="received" role="status">
                {localReview
                  ? "Preview complete. No address was added to the list."
                  : "You are on the list. See you on Monday."}
              </p>
            ) : (
              <NewsletterForm onSuccess={() => setSubscribed(true)} />
            )}
          </div>
        </div>
      </section>{" "}
    </>
  );
}
