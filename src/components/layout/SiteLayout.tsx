import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BouleMark, Chevron, MoonIcon, SocialNav, SunIcon } from "../../bakery/BakeryIcons";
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
  const isAbout = pathname.startsWith("/about");
  const isNewsletter = pathname.startsWith("/newsletter");
  const isFermentary = pathname.startsWith("/fermentary");

  return (
    <div className="app-shell" id="top">
      <a className="skip" href={isHome ? "#menu" : "#main"}>
        {isHome ? "Skip to the menu" : "Skip to content"}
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
            <a href="#menu" data-nav="menu">Menu</a>
          ) : (
            <Link to="/" hash="menu" data-nav="menu">Menu</Link>
          )}
          <Link to="/about" data-nav="about" aria-current={isAbout ? "page" : undefined}>
            About
          </Link>
          <Link to="/newsletter" data-nav="newsletter" aria-current={isNewsletter ? "page" : undefined}>
            Newsletter
          </Link>
        </nav>

        <button
          className="tbtn"
          id="theme"
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to daylight" : "Switch to evening light"}
        >
          <MoonIcon />
          <SunIcon />
        </button>
      </header>

      {children}

      <footer className="foot wrap">
        <a className="foot-site" href="https://gustavonline.com" target="_blank" rel="noopener noreferrer">
          <span className="g-mark" aria-hidden="true">
            <img className="g-light" src="/assets/brand/gustav-g.svg" width={28} height={28} alt="" />
            <img className="g-dark" src="/assets/brand/gustav-g-dark.svg" width={28} height={28} alt="" />
          </span>
          <span>gustavonline</span>
          <Chevron />
          <span className="vh"> (opens in a new tab)</span>
        </a>

        <p className="foot-credit">
          {isFermentary ? (
            <>
              Thanks{" "}
              <a href="https://www.youtube.com/@AndreasElmstrom" target="_blank" rel="noopener noreferrer">
                Andreas Elmstrøm<span className="vh"> (opens in a new tab)</span>
              </a>{" "}
              for the inspiration
            </>
          ) : (
            <>
              Inspired by{" "}
              <a href="https://www.youtube.com/@FrederikPahuus" target="_blank" rel="noopener noreferrer">
                Frederik Pahuus<span className="vh"> (opens in a new tab)</span>
              </a>
              ’ menu card
            </>
          )}
        </p>

        <SocialNav />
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
