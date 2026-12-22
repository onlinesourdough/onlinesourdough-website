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
  const [priceOpen, setPriceOpen] = useState(false);
  const [loomOpen, setLoomOpen] = useState(false);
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
          Not the bread kind. My girlfriend bakes real sourdough. I stole her
          method so businesses can own their data and context, and make
          technology and AI work for them.
        </p>
        <div className="actions">
          <a className="btn" href="/fermentary/">
            Work with me 1:1
          </a>
          <a className="plain" href="#about">
            Read my story
          </a>
        </div>
      </section>

      <div className="wrap">
        <section className="about" id="about">
          <article className="about-letter">
            <h2>
              Hey, I am <em>Gustav.</em>
            </h2>
            <figure className="about-desk">
              <div className="about-desk-media">
                <img
                  src="/assets/letters/office-display.webp"
                  alt="My 300 DKK Apple Cinema Display at the office"
                  width="810"
                  height="1080"
                  loading="lazy"
                />
                <button
                  type="button"
                  className={
                    priceOpen ? "hero-price-tag is-open" : "hero-price-tag"
                  }
                  aria-expanded={priceOpen}
                  aria-controls="monitor-price-note"
                  onClick={() => setPriceOpen((open) => !open)}
                >
                  <span>300 DKK</span>
                  <span aria-hidden="true">{priceOpen ? "×" : "↗"}</span>
                </button>
                {priceOpen && (
                  <div
                    id="monitor-price-note"
                    className="hero-price-popover"
                    role="status"
                  >
                    Drove two hours for this 30-inch display. Petrol
                    conveniently excluded. Still convinced I saved money.
                  </div>
                )}
              </div>
              <figcaption>Very heavy. Tap the price tag.</figcaption>
            </figure>
            <p>
              I live in Denmark with my long-term girlfriend, our two kids and
              our dog Hubert. I am also wrapping up my degree in IT
              architecture.
            </p>
            <p>
              My curiosity about technology started early. My dad traveled a lot
              for work and came home with new Apple products from the US. By 12
              or 13, I was livestreaming Minecraft on Twitch and setting up our
              Wi-Fi router with IP addresses and port forwarding so my friends
              could join my server. If my dad was not home to help, there was
              always Google and YouTube. Not long after, I built my first gaming
              PC.
            </p>
            <p>
              That same curiosity is still with me. These days I am curious
              about <strong>how far I can take my small business.</strong> I
              share what I try and what I learn along the way.
            </p>
            <p>
              I recently drove two hours to pick up this 30-inch Apple Cinema
              Display for 300 DKK. It came out in 2004, so it is almost as old
              as I am, and it still runs at a sharp 2K resolution. That is great
              engineering work from Apple, and it is the kind of work I want to
              do on my own business and with my clients too: building solid
              things that hold up for years. Having it on my desk takes me right
              back to those days with my dad.
            </p>
            <div id="method" className="letter-method" aria-labelledby="method-h">
              <h2 id="method-h">
                Exactly what is a <em>sourdough starter?</em>
              </h2>
              <p>
                At home, my girlfriend bakes sourdough. She showed me how a
                little <strong>flour and water</strong> becomes a starter. You
                use some, keep the rest and feed it again.
              </p>
              <div className="method-photos">
                <figure className="method-snap is-left">
                  <img
                    src="/assets/letters/sourdough-pots.webp"
                    alt="A brand-new green cast-iron pot beside the worn-out black one on an oak desk"
                    width="1280"
                    height="736"
                    loading="lazy"
                  />
                  <figcaption>
                    Her new green cast-iron pot for Christmas, beside the
                    worn-out old one.
                  </figcaption>
                </figure>
                <figure className="method-snap is-right">
                  <img
                    src="/assets/letters/sourdough-loaf.jpg"
                    alt="A freshly baked golden scored sourdough loaf resting on a wooden board in morning daylight"
                    width="1500"
                    height="2000"
                    loading="lazy"
                  />
                  <figcaption>
                    Made by the competent half of this household.
                  </figcaption>
                </figure>
              </div>
              <p className="method-bridge">
                My online starter has two ingredients too.{" "}
                <strong>Data and context.</strong>
              </p>
              <dl className="method-rows">
                <div className="method-row">
                  <dt>Data</dt>
                  <dd>
                    The raw facts your business creates every day: your clients,
                    past projects, emails, numbers and files. On its own, data
                    is like dry flour. It sits there, but it does not explain
                    itself.
                  </dd>
                </div>
                <div className="method-row">
                  <dt>Context</dt>
                  <dd>
                    The meaning, relationships and rules wrapped around it.
                    Knowing a quiet client is a long-term partner, what good
                    work looks like to them and why you paused last month lives
                    in clear memory buckets instead of only inside people’s
                    heads.
                  </dd>
                </div>
              </dl>
              <div className="method-connector" aria-hidden="true">
                <span className="method-connector-stem" />
                <span className="method-connector-badge">Data + Context</span>
                <span className="method-connector-arrow">↓</span>
              </div>
              <div className="method-starter-result">
                <span className="method-starter-label">Your starter</span>
                <p>
                  Mix data and context together and keep feeding it as your
                  business grows so you avoid context rot. Every new colleague,
                  piece of software and agent works from the same understanding,
                  and your business stays adaptable no matter how fast tech
                  changes or what gets released next.
                </p>
              </div>
              <p className="method-closing">
                Together, we turn your data and context into valuable work by
                rethinking how people, software, and AI agents transform your
                business.
              </p>
              <a className="ink-link" href={resourcesOrigin + "/the-method/"}>
                The OSM method
              </a>
            </div>
          </article>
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
                height="52"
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
            <article className="loom-story-card">
              <div className="loom-trigger-wrap">
                <button
                  type="button"
                  className={loomOpen ? "loom-trigger is-open" : "loom-trigger"}
                  aria-expanded={loomOpen}
                  aria-controls="loom-bubble"
                  onClick={() => setLoomOpen((open) => !open)}
                >
                  <img
                    src="/assets/bakery/loom.png"
                    alt="Loom, Gustav's AI agent"
                    width="68"
                    height="48"
                    loading="lazy"
                  />
                  <span className="loom-hint">
                    {loomOpen ? "Close ×" : "Tap Loom"}
                  </span>
                </button>
                {loomOpen && (
                  <p id="loom-bubble" className="loom-bubble" role="status">
                    “Everyone should have someone like me.”
                  </p>
                )}
              </div>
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
                Take the method you only deliver 1:1 today and turn it into an
                app, internal software or a recurring service built on your own
                data and expertise.
              </p>
            </article>
            <article>
              <h3>Build a leaner business</h3>
              <p>
                Let sales and delivery share the same data and systems. You can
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

      <div className="menu-title menu-title-mid wrap">
        <h2 id="start">
          How we can <em>work together</em>
        </h2>
        <p className="section-note">
          Start free on your own, or we can work together.
        </p>
      </div>
      <div className="open-shop">
        <WalkInCounter theme={theme} />
      </div>

      <div className="wrap">
        <section
          className="home-stories home-stories-framed"
          id="stories"
          aria-labelledby="home-stories-title"
        >
          <div className="home-stories-gallery">
            <figure className="home-stories-lead">
              <img
                src="/assets/letters/office-display.webp"
                alt="Gustav's 30-inch Apple Cinema Display beside his laptop on his desk in Denmark"
                width="810"
                height="1080"
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 60%" }}
                className="is-visible"
              />
            </figure>
            <div className="home-stories-pair">
              <div
                className="home-stories-sub is-narrow is-coming-soon"
                role="img"
                aria-label="Founder handover photos coming soon"
              >
                <div className="home-stories-placeholder">
                  <span className="home-stories-badge">Coming soon</span>
                  <span className="home-stories-label">Client handover</span>
                </div>
              </div>
              <div
                className="home-stories-sub is-wide is-coming-soon"
                role="img"
                aria-label="Live 1:1 build clips coming soon"
              >
                <div className="home-stories-placeholder">
                  <span className="home-stories-badge">Filming next</span>
                  <span className="home-stories-label">
                    Live 1:1 build on camera
                  </span>
                </div>
              </div>
            </div>
            <p className="home-stories-note">
              My desk in Denmark. More founder photos and clips coming soon.
            </p>
          </div>
          <div className="home-stories-copy">
            <h2 id="home-stories-title">
              Stories<em>.</em>
            </h2>
            <p>
              I have been spending time with other founders here in Denmark. See
              how we set up their starter, build around it and hand over the
              keys so they own every piece themselves.
            </p>
            <div className="home-stories-action">
              <a className="btn" href="/stories/">
                Read the stories
              </a>
            </div>
          </div>
        </section>

        <div className="monday-letter">
          <article className="personal-letter" id="letter">
            <div className="letter-photos">
              <figure className="letter-photo">
                <img
                  src="/assets/letters/forest-walk.jpg"
                  alt="Gustav walking along a wooden boardwalk through a sunlit green Danish forest"
                  width="1500"
                  height="2000"
                  loading="lazy"
                />
                <figcaption>
                  I love working at that old monitor. I also want more time out
                  here walking with Hubert.
                </figcaption>
              </figure>
              <figure className="letter-photo letter-photo-hubert">
                <img
                  src="/assets/letters/hubert-carseat.webp"
                  alt="Hubert, Gustav's scruffy dog, riding calmly in a child car seat looking out the window"
                  width="1200"
                  height="1600"
                  loading="lazy"
                />
                <figcaption>
                  Hubert. Refuses to sit anywhere except the kid’s car seat.
                </figcaption>
              </figure>
            </div>
            <h2>What a time to run a business.</h2>
            <p>
              Technology has changed what it takes to run a company. Small
              businesses with the right mix of people, software and agents can
              now build and deliver what used to take a large organization and
              a major project. That is why I keep my Sundays screen-free and
              build a lean business around my family, with time to get outside
              and walk in nature with our dog Hubert, not the other way around.
            </p>
            <p>
              I learned most of this the practical way. Back in 2020 I started
              in customer support at Deco Group. I kept asking questions about
              clumsy processes until a great boss gave me a chance to move into
              the IT team, where I first saw how a company actually runs on
              software. Around the same time, I became a first-time dad at 21
              and launched my first business alongside it: Organic Universe, an
              online shop with my friend Victor making everyday products more
              responsibly, starting with phone cases and a recycling deal with
              MAKEEN Energy.
            </p>
            <p>
              In 2023 I joined the IT team at MAKEEN Energy. I could follow a
              data source all the way back to its origin and still have to ask
              someone what it meant and what its context was. Think about that
              phone case order from our shop: a computer can easily find the
              order, the date and the price. That is just data. How would it
              know about our recycling deal with MAKEEN Energy, or whether that
              deal was still active? That only lived in our heads. That is when
              it clicked for me: the hard part is never the data or the
              software. It is the context that only lives in people’s heads.
            </p>
            <p>
              Meanwhile, I had started Arc’IT AI with the dream of building a
              big IT consultancy. By 2024, after taking on consulting projects
              and becoming a dad for the second time, I realized I did not want
              to grow by hiring a big team and chasing bigger projects.
              Technology was moving fast enough that my clients could handle
              more and more themselves once their data and context were
              structured properly.
            </p>
            <p>
              I believe the businesses that get their valuable data and
              context in order now are the ones that will thrive in what is
              coming next. You already know so much about your business. I want
              to help you put that to work.
            </p>
            <p className="letter-date">December 2026</p>
          </article>
        </div>
        <section className="reading" aria-labelledby="reading-title">
          <h2 id="reading-title">
            Content I create from my <em>messy desk</em>
          </h2>
          <p className="section-note">
            Latest posts, videos and builds from LinkedIn, X and YouTube.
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
      <section id="newsletter" className="invite">
        <div className="invite-card">
          <div className="invite-copy">
            <h2>
              Letter every <em>Monday.</em>
            </h2>
            <p>
              Real notes from running my business, working with clients and life
              away from my desk.{" "}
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
    </>
  );
}
