import "../../editorial/closing.css";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BouleMark,
  Chevron,
  MoonIcon,
  SocialNav,
  SunIcon,
} from "../../bakery/BakeryIcons";
import { ThemeProvider, useBakeryTheme } from "../../bakery/ThemeContext";

function ShellInner({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useBakeryTheme();
  const [stuck, setStuck] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/" || pathname === "";
  const isFermentary = pathname.startsWith("/fermentary");
  const isAbout = pathname.startsWith("/about");
  const isNewsletter = pathname.startsWith("/newsletter");

  return (
    <div className="app-shell" id="top">
      <a className="skip" href={isHome ? "#start" : "#main"}>
        {isHome ? "Skip to the four options" : "Skip to content"}
      </a>

      <header className={`nav wrap${stuck ? " stuck" : ""}`}>
        {isHome ? (
          <a className="brand" href="#top" aria-label="onlinesourdough, home">
            <BouleMark />
            <span>onlinesourdough</span>
          </a>
        ) : (
          <Link className="brand" to="/" aria-label="onlinesourdough, home">
            <BouleMark />
            <span>onlinesourdough</span>
          </Link>
        )}

        <nav aria-label="Main">
          {isHome ? (
            <a href="#start" data-nav="menu">
              Ways to start
            </a>
          ) : (
            <Link to="/" hash="start" data-nav="menu">
              Ways to start
            </Link>
          )}
          <Link
            to="/fermentary"
            data-nav="fermentary"
            aria-current={isFermentary ? "page" : undefined}
          >
            Work 1:1
          </Link>
          {isHome ? (
            <a href="#about" data-nav="about">
              About
            </a>
          ) : (
            <Link
              to="/about"
              data-nav="about"
              aria-current={isAbout ? "page" : undefined}
            >
              About
            </Link>
          )}
          {isHome ? (
            <a href="#newsletter" data-nav="newsletter">
              Newsletter
            </a>
          ) : (
            <Link
              to="/newsletter"
              data-nav="newsletter"
              aria-current={isNewsletter ? "page" : undefined}
            >
              Newsletter
            </Link>
          )}
        </nav>

        <button
          className="tbtn"
          id="theme"
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to daylight" : "Switch to evening light"
          }
        >
          <MoonIcon />
          <SunIcon />
        </button>
      </header>

      {children}

      <footer className="closing">
        <nav className="directory" aria-label="Explore the site">
          <div>
            <h3>About</h3>
            <a href="/#about">About me</a>
            <a href="/#inside">Inside my business</a>
            <a href="/#letter">A note from Gustav</a>
            <a href="/#newsletter">Newsletter</a>
          </div>
          <div>
            <h3>Try it yourself</h3>
            <a href="https://resources.onlinesourdough.com/">
              Browse the library
            </a>
            <a href="/#method">The method</a>
            <a href="https://resources.onlinesourdough.com/in-practice/">
              In practice
            </a>
            <a href="https://resources.onlinesourdough.com/architecture/">
              My architecture
            </a>
          </div>
          <div>
            <h3>Work one-on-one</h3>
            <a href="/fermentary/">The Fermentary</a>
            <a href="/fermentary/#investment">Pricing and terms</a>
            <a href="https://gustavanderson.notion.site/4336d2e17f5681cca91efe05ff16540b?pvs=105">
              Complete Bakes
            </a>
            <a href="mailto:hello@gustavonline.com">Email me</a>
          </div>
        </nav>
        <div className="foot">
          <a
            className="foot-site"
            href="https://gustavonline.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="g-mark" aria-hidden="true">
              <img
                className="g-light"
                src="/assets/brand/gustav-g.svg"
                width={28}
                height={28}
                alt=""
              />
              <img
                className="g-dark"
                src="/assets/brand/gustav-g-dark.svg"
                width={28}
                height={28}
                alt=""
              />
            </span>
            <span>gustavonline</span>
            <Chevron />
            <span className="vh"> (opens in a new tab)</span>
          </a>

          <SocialNav />
        </div>
      </footer>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ShellInner>{children}</ShellInner>
    </ThemeProvider>
  );
}
