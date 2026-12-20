import { useRef, useState } from "react";
import { Chevron } from "../bakery/BakeryIcons";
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
          Founder <em>stories.</em>
        </h1>
        <p>
          I spend a fair bit of my week sitting next to other founders, figuring
          out how their businesses work. Here are a few things we’ve been
          working on.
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
            The little business I run from this desk.
          </h2>
          <p>
            I write my Monday letter here. It is also where I build internal
            software, run three websites, work with clients and explore how
            changing technology reshapes small-business work.
          </p>
          <p>
            I recently moved my bookkeeping from Billy to Numina, using my
            starter to sort through the receipts while I still checked
            everything before it went into the books.
          </p>
          <a className="story-link" href={library + "/architecture/"}>
            See how I’ve set things up <Chevron />
          </a>
        </div>
      </article>

      <article
        className="story-chapter is-handover"
        aria-labelledby="story-handover"
      >
        <div className="story-copy handover-copy">
          <h2 id="story-handover">He makes the changes himself now.</h2>
          <p>
            A founder here in Denmark runs a paid community. He wanted to give
            his members better analysis, right where they were already spending
            their time.
          </p>
          <p>
            We built the software together. When it was ready, I handed over the
            code and the notes on how everything worked.
          </p>
          <p>
            These days, when he wants to change something, he can sit down and
            do it himself.
          </p>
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
            Photos and clips from this handover coming soon.
          </p>
        </div>
      </article>

      <article
        className="story-chapter is-filming"
        aria-labelledby="story-next-up"
      >
        <div className="story-copy filming-copy">
          <h2 id="story-next-up">This time we’re bringing a camera.</h2>
          <p>
            A friend I share an office with has been building and releasing his
            own apps. We’re going to sit down together and work through his
            business, one session at a time.
          </p>
          <p>I’d like to show you what happens between the sessions, too.</p>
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
          Have a look at The Fermentary <Chevron />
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
