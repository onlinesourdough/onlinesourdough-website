import { useState } from "react";
import { NewsletterForm } from "../../../family/NewsletterPage";
import { localReview, resourcesOrigin } from "../../../family/preview";
import { WalkInCounter } from "../../../bakery/WalkInCounter";
import { Studio } from "../../../bakery/Studio";
import { useBakeryTheme } from "../../../bakery/ThemeContext";
import { useMedia } from "../../../editorial/media";
import "./onepage.css";
import "./editorial.css";

export function LandingPage() {
  const media = useMedia();
  const { theme } = useBakeryTheme();
  const [subscribed, setSubscribed] = useState(false);
  return (
    <>
      <section
        className="hero wrap"
        aria-labelledby="h1"
        data-layout="a"
        data-live="1"
      >
        <Studio />
        <div className="hero-title">
          <h1 id="h1" aria-label="My business runs on a sourdough starter.">
            <span className="lines">
              <span className="line active">
                My business runs on{" "}
                <span className="finish">
                  a <em>sourdough starter.</em>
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
              srcSet="/assets/gustav-natural-192.webp 192w, /assets/gustav-natural-480.webp 480w"
              sizes="(max-width: 530px) 60px, 96px"
              width="96"
              height="96"
              alt="Gustav Anderson"
            />
          </a>
        </div>
        <p className="lede">
          Not the bread kind. An online starter for how my business actually
          works. Scroll down and I’ll show you.
        </p>
        <div className="actions">
          <a className="btn" href="#about">
            Show me
          </a>
          <a className="plain" href="/fermentary/">
            Work with me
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
              architecture.
            </p>
            <p>
              My curiosity about computers started early. My dad traveled a lot
              for work and came home with new Apple products from the US. By 12
              or 13, I was livestreaming Minecraft on Twitch and setting up our
              Wi-Fi router with IP addresses and port forwarding so my friends
              could join my server. If my dad wasn’t home to help, there was
              always Google and YouTube. Not long after, I built my first gaming
              PC.
            </p>
            <p>
              That same curiosity is still with me. These days I’m curious about{" "}
              <strong>how far I can take my small business.</strong> I share
              what I try and what I learn along the way.
            </p>
            <p>
              I recently drove two hours to pick up this 30-inch Apple Cinema
              Display for 300 DKK. It’s on my desk at the office now. Having it
              there takes me right back to those days with my dad.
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
              Exactly what an <em>online sourdough starter</em> is
            </h2>
            <p>
              At home, my girlfriend bakes sourdough bread. Being as curious as
              I am, I started asking her how it actually works. What is a
              sourdough starter? How do you get bakes this good?
            </p>
            <p>
              For Christmas I bought her a new cast-iron pot in a nice green
              color because her old one is worn out (shhh, don’t tell her, it’s
              not the 24th yet as I’m writing this).
            </p>
            <figure className="method-photo">
              <img
                src="/assets/letters/sourdough-pots.webp"
                alt="A brand-new green cast-iron pot beside the worn-out black one on an oak desk next to a laptop and leather notebook"
                width="1280"
                height="736"
                loading="lazy"
              />
              <figcaption>
                New green pot on the left. Worn-out veteran on the right.
              </figcaption>
            </figure>
            <p>
              She taught me it’s really simple. You start with two things:{" "}
              <strong>flour and water.</strong> Flour on its own is just dry
              powder. Mix them together and it comes alive. You use part of it
              to bake and keep the rest for next time.{" "}
              <strong>To keep it alive, you have to keep feeding it.</strong>{" "}
              If you forget about it, it dies.
            </p>
            <p>
              That made me realize the knowledge inside a business works the
              exact same way. It starts with two ingredients too:{" "}
              <strong>data and context.</strong>
            </p>
            <p>
              <strong>Data</strong> is the raw facts your business creates every
              day: your clients, past projects, emails, numbers and files. On
              its own, data is like dry flour. It sits there, but it doesn’t
              explain itself.
            </p>
            <p>
              <strong>Context</strong> is the meaning, relationships and rules
              wrapped around it. Your system can show a client, their last
              project and two weeks of silence. Context is knowing they are a
              long-term partner, what good work looks like to them, who signs
              off and why you paused last month. It enriches your data and
              turns raw facts into real understanding.
            </p>
            <p>
              Mix your data and context together and you have your{" "}
              <strong>online sourdough starter.</strong> Keep feeding it with
              what you learn as you build and grow your business, and it stays
              alive. Every new colleague, piece of software and AI agent can
              work from the same understanding instead of having to guess.
            </p>
            <p>
              Technology evolves fast. Every month brings a more capable AI
              model or a new tool. When you own your sourdough starter, your
              business stays adaptable. You are ready to put whatever comes next
              to work instead of starting over.
            </p>
            <p>
              Together, we turn your data and context into valuable work by
              rethinking how people, software, and AI agents transform your
              business.
            </p>
            <a className="ink-link" href={resourcesOrigin + "/the-method/"}>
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
                Every Monday I write about what worked in my business and what
                I changed. Those notes feed my starter, so when I write a post
                or film a video, the details are right there.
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
                I share my rough ideas with Loom, my day-to-day AI agent. We
                plan the week together. Loom gets my other agents started on
                the work and I decide what goes out and when.
              </p>
              <a
                className="ink-link"
                href={resourcesOrigin + "/guide/agentic-systems/"}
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
              <h3>Owning my personal models</h3>
              <p>
                I use my starter and personal models for research and video
                editing. For me, the future is owning your intelligence instead
                of renting it, keeping data private and tuning models to how you
                work.
              </p>
              <a className="ink-link" href="/fermentary/#early-access">
                Included in The Fermentary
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
              <h3>Turn know-how into a new offer</h3>
              <p>
                Take the method you only deliver 1:1 today and turn it into a
                tool, an app or a recurring service built on your own data
                and expertise.
              </p>
            </article>
            <article>
              <h3>Build a leaner business</h3>
              <p>
                Let sales and delivery share the same data and tools. You can
                grow without adding a new subscription or a messy handoff at
                every step.
              </p>
            </article>
            <article>
              <h3>Systematize recurring deliverables</h3>
              <p>
                Turn work you do each week into an agentic system. Set the
                rules once, use them for each new client and approve what
                goes out.
              </p>
            </article>
            <article>
              <h3>Work on your business, not in it</h3>
              <p>
                Put your data and decisions in one place so you can get them
                out of your head. Then step back and steer what comes next.
              </p>
            </article>
          </div>
        </section>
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
      <div className="wrap">
        <div className="monday-letter">
          <article className="personal-letter" id="letter">
            <figure className="letter-photo">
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
            <h2>What a time to run a small business.</h2>
            <p>
              In 2022 I wanted to build a big IT consultancy. Somewhere along
              the way I realized I didn’t want to grow by hiring a big team and
              chasing more projects. I keep my Sundays screen-free and want a
              lean business built around my family, not the other way around.
            </p>
            <p>
              Technology has changed what it takes to run a company. A small
              team with the right mix of people, software and agents can now
              build and deliver what used to take a large organization and
              a major project.
            </p>
            <p>
              I learned a lot of this the practical way. Back in 2020 I started
              in customer support at Deco Group. I kept asking questions about
              clumsy processes until a great boss gave me a chance to move into
              the IT team. Working on webshops and internal business systems was
              where I first saw how a company actually runs on software.
            </p>
            <p>
              Around the same time, I was running Organic Universe, an online
              shop with my friend Victor. The idea was everyday products made
              more responsibly, starting with phone cases, and we had a deal
              with MAKEEN Energy so customers could send their old cases back to
              be recycled.
            </p>
            <p>
              In 2023 I joined the IT team at MAKEEN Energy. I could follow a
              data source all the way back to its origin and still have to ask
              someone what it meant and what its context was.
            </p>
            <p>
              Think about that phone case order. A computer can easily find the
              order, the date and the price. That’s just data. But how would it
              know about our recycling deal with MAKEEN Energy, or whether that
              deal was still active? That only lived in our heads. That’s when
              it clicked for me: the hard part is never the data or the tools.
              It’s the context that only lives in people’s heads.
            </p>
            <p>
              I believe the small businesses that get their valuable data and
              context in order now are the ones that will thrive in what’s
              coming next. You already know so much about your business. I want
              to help you put that to work.
            </p>
            <p className="letter-date">December 2026</p>
          </article>
        </div>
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
              At least one letter every Monday with real notes from running my
              business, working with clients, what I’m learning and life away
              from my desk. Take what’s useful and leave the rest.{" "}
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
      </section>
      <div className="wrap">
        <section className="reading" aria-labelledby="reading-title">
          <h2 id="reading-title">
            From my <em>messy desk</em>
          </h2>
          <p className="section-note">
            A little of what I’ve shared and what I’m working on next.
          </p>
          <div className="reading-links">
            <a hrefLang={media[0].language} href={media[0].link}>
              <span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="4"></rect>
                  <path
                    fill="white"
                    d="M5 10h3v9H5zm1.5-5a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 1 1 0-3.2M10 10h3v1.2C15 8.6 19 9 19 14v5h-3v-4.8c0-2.6-3-2.6-3 0V19h-3z"
                  ></path>
                </svg>
                {media[0].label}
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
                {media[1].label}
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
                {media[2].label}
              </span>
              <strong>{media[2].title}</strong>
              <small>{media[2].action}</small>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
