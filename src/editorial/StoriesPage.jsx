import { useRef, useState } from "react";
import { resourcesOrigin as library } from "../family/preview";
import { StoryLightbox, StoryMediaTile } from "./StoryMedia";
import "./stories.css";

const chapters = {
  handover: [
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "Paid community handover",
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "Workflow notes",
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "After handover clip",
    },
  ],
  desk: [
    {
      type: "image",
      src: "/assets/letters/office-display.webp",
      alt: "Gustav's 30-inch Apple Cinema Display beside his laptop on his desk in Denmark",
      caption: "The 300 DKK monitor is still doing its job.",
      disclosure: "Real photo from Gustav’s desk in Denmark",
      width: 810,
      height: 1080,
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "Morning letter notes",
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "Desk walkthrough clip",
    },
  ],
  filming: [
    {
      type: "placeholder",
      badge: "Filming next",
      label: "Live 1:1 build on camera",
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "Behind the camera",
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "First working session",
    },
    {
      type: "placeholder",
      badge: "Coming soon",
      label: "Between sessions",
    },
  ],
};

export function StoriesPage() {
  const [lightbox, setLightbox] = useState(null);
  const returnFocusRef = useRef(null);

  const openFrame = (chapterKey, index, triggerEl) => {
    returnFocusRef.current = triggerEl;
    setLightbox({ chapterKey, index });
  };

  const activeItems = lightbox
    ? chapters[lightbox.chapterKey].filter((item) => item.type !== "placeholder")
    : [];

  return (
    <div className="stories-page">
      <header className="stories-opening">
        <h1>
          Stories<em>.</em>
        </h1>
        <p>
          Throughout my week I try to connect with other founders, both online
          and in person, to see how their businesses actually work. Along the
          way I try to create good content around what we build and share as
          much of what we learn as possible.
        </p>
      </header>

      <article
        className="story-chapter is-desk"
        aria-labelledby="story-own-business"
      >
        <div className="desk-gallery">
          <div className="desk-mosaic">
            <StoryMediaTile
              item={chapters.desk[0]}
              className="frame-desk-portrait"
              lightboxOpen={Boolean(lightbox)}
              eager
              onOpen={(el) => openFrame("desk", 0, el)}
            />
            <div className="desk-side-stack">
              <StoryMediaTile
                item={chapters.desk[1]}
                className="frame-desk-side"
                lightboxOpen={Boolean(lightbox)}
                onOpen={(el) => openFrame("desk", 1, el)}
              />
              <StoryMediaTile
                item={chapters.desk[2]}
                className="frame-desk-side"
                lightboxOpen={Boolean(lightbox)}
                onOpen={(el) => openFrame("desk", 2, el)}
              />
            </div>
          </div>
          <p className="story-gallery-note">
            My desk on the left. More clips from my desk coming soon.
          </p>
        </div>

        <div className="story-copy desk-copy">
          <h2 id="story-own-business">
            My small business I run from my messy desk at home and the small
            office.
          </h2>
          <p>
            I write my Monday letter here, work with clients and explore how
            changing technology reshapes business work. Here is what runs on my
            own online sourdough starter today:
          </p>
          <ul className="story-bullets">
            <li>
              <strong>Fully automated bookkeeping</strong>: moved my entire
              company from Billy to Numina using my starter to sort receipts,
              match bank lines and prepare VAT reviews while I approve every
              entry.
            </li>
            <li>
              <strong>Remote machine setup &amp; local AI models</strong>:
              running a dedicated remote agent machine at home that handles
              background work and hosts private local models on my own hardware.
            </li>
            <li>
              <strong>Levain shared workspace</strong>: building an open
              AI-native workspace designed to replace dozens of scattered
              business subscriptions.
            </li>
            <li>
              <strong>Three websites, Starters &amp; open-source builds</strong>
              : running this site, gustavonline.com, Starters guides and six
              open-source projects from one Business Operating Model.
            </li>
          </ul>
          <a className="story-link" href={library + "/architecture/"}>
            See my setup
          </a>
        </div>
      </article>

      <article
        className="story-chapter is-handover"
        aria-labelledby="story-handover"
      >
        <div className="story-copy handover-copy">
          <h2 id="story-handover">He builds and ships it himself now.</h2>
          <p>
            A founder and good friend here in Denmark runs a paid community in
            the crypto and investing world, and has taught me a lot about
            investing along the way. He wanted a dedicated community app for his
            members packed with technical analysis features for investors.
          </p>
          <ul className="story-bullets">
            <li>
              <strong>Built the data and software base together</strong>:
              mapped how his community runs and built complex data pipelines
              aggregating market data from multiple sources alongside the core
              app structure.
            </li>
            <li>
              <strong>Full handover with zero lock-in</strong>: once the
              initial setup was ready, he got all the code, notes and documentation
              so he owned everything himself.
            </li>
            <li>
              <strong>Now building frontend and backend himself</strong>:
              starting with no technical background, he now uses his own online
              sourdough starter and agentic systems to build and maintain the
              app, going live in 2027.
            </li>
          </ul>
          <a
            className="story-link"
            href="https://www.youtube.com/@matthaeusehlers"
            target="_blank"
            rel="noreferrer"
          >
            Watch Matthæus on YouTube
          </a>
        </div>

        <div className="handover-lead">
          <StoryMediaTile
            item={chapters.handover[0]}
            className="frame-handover-lead"
            lightboxOpen={Boolean(lightbox)}
            onOpen={(el) => openFrame("handover", 0, el)}
          />
        </div>

        <div className="handover-details">
          <StoryMediaTile
            item={chapters.handover[1]}
            className="frame-handover-detail"
            lightboxOpen={Boolean(lightbox)}
            onOpen={(el) => openFrame("handover", 1, el)}
          />
          <StoryMediaTile
            item={chapters.handover[2]}
            className="frame-handover-detail"
            lightboxOpen={Boolean(lightbox)}
            onOpen={(el) => openFrame("handover", 2, el)}
          />
          <p className="story-gallery-note">
            Photos, clips and videos from our work together coming soon.
          </p>
        </div>
      </article>

      <article
        className="story-chapter is-filming"
        aria-labelledby="story-next-up"
      >
        <div className="story-copy filming-copy">
          <h2 id="story-next-up">Next time, we are bringing the camera.</h2>
          <p>
            I have been talking with a good friend I share an office with who
            has three or four app ideas, has already built and shipped apps with
            real traction and wants to start creating more content around what
            he is building.
          </p>
          <p>
            We are going to sit down together and work through his business, one
            session at a time. I want to show you what happens between the
            sessions too, and how we turn an already strong technical business
            into a lean online sourdough starter so it keeps staying strong.
          </p>
          <p>
            Want to be the next one?{" "}
            <a className="inline-mail" href="mailto:hello@gustavonline.com">
              Email me
            </a>
            .
          </p>
        </div>

        <div className="filming-media">
          <StoryMediaTile
            item={chapters.filming[0]}
            className="frame-filming-wide"
            lightboxOpen={Boolean(lightbox)}
            onOpen={(el) => openFrame("filming", 0, el)}
          />

          <div className="filming-trio">
            <StoryMediaTile
              item={chapters.filming[1]}
              className="frame-filming-detail"
              lightboxOpen={Boolean(lightbox)}
              onOpen={(el) => openFrame("filming", 1, el)}
            />
            <StoryMediaTile
              item={chapters.filming[2]}
              className="frame-filming-detail"
              lightboxOpen={Boolean(lightbox)}
              onOpen={(el) => openFrame("filming", 2, el)}
            />
            <StoryMediaTile
              item={chapters.filming[3]}
              className="frame-filming-detail"
              lightboxOpen={Boolean(lightbox)}
              onOpen={(el) => openFrame("filming", 3, el)}
            />
          </div>

          <p className="story-gallery-note filming-note">
            Filming next · Real sessions and clips coming soon
          </p>
        </div>
      </article>

      <section className="stories-closing">
        <h2>
          Want to work <em>together?</em>
        </h2>
        <p>
          We work 1:1 on your business, building everything directly in your own
          setup so you own it completely.
        </p>
        <a className="btn" href="/fermentary/">
          Have a look at The Fermentary
        </a>
      </section>

      <StoryLightbox
        items={activeItems}
        activeIndex={lightbox?.index ?? null}
        onClose={() => setLightbox(null)}
        onSelect={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        returnFocusRef={returnFocusRef}
      />
    </div>
  );
}
