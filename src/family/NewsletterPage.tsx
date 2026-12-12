import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Chevron } from "../bakery/BakeryIcons";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { newsletterReceipt, submitNewsletter } from "./newsletter";
import { localReview } from "./preview";

export function NewsletterPage() {
  const isThanksPath =
    typeof window !== "undefined" && window.location.pathname.replace(/\/$/, "").endsWith("/thank-you");
  const hasReceipt = isThanksPath && newsletterReceipt();

  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [done, setDone] = useState(hasReceipt);

  usePageMetadata({
    title: `${done ? "Newsletter signup" : "Newsletter"} | onlinesourdough`,
    description:
      "Gustav writes about the software he builds, the work he delegates to AI agents and what he learns running his business.",
    url: `https://onlinesourdough.com/newsletter/${isThanksPath ? "thank-you/" : ""}`,
    themeColor: "#f8f2e8",
    ogTitle: `${done ? "Newsletter signup" : "Newsletter"} | onlinesourdough`,
    ogDescription:
      "Gustav writes about the software he builds, the work he delegates to AI agents and what he learns running his business.",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const trimmed = email.trim();
    if (!trimmed || !event.currentTarget.checkValidity()) {
      setStatus("Please enter a valid email address.");
      return;
    }

    setBusy(true);
    setStatus("");
    try {
      await submitNewsletter(trimmed, "onlinesourdough");
      setDone(true);
      if (!localReview && typeof window !== "undefined") {
        window.history.replaceState(null, "", "/newsletter/thank-you/");
      }
    } catch {
      setStatus("The signup could not be completed. Your email is still here. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main id="main" className="sub-main">
      {!done ? (
        <section className="nl wrap" id="ask" aria-labelledby="h1">
          <h1 id="h1">Newsletter</h1>
          <p className="nl-line">
            I write about the tools I build, the decisions behind them and what happens when I use them in my business.
          </p>
          <form className="signup" onSubmit={handleSubmit} noValidate aria-busy={busy}>
            <label className="vh" htmlFor="nl-email">
              Email address
            </label>
            <div className="field">
              <input
                id="nl-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-describedby="nl-consent nl-status"
              />
              <button className="btn" type="submit" disabled={busy}>
                <span>{busy ? "Subscribing…" : "Subscribe"}</span>
                <Chevron />
              </button>
            </div>
            <p className="consent" id="nl-consent">
              Personally written by{" "}
              <a href="https://gustavonline.com/" target="_blank" rel="noopener noreferrer">
                Gustav<span className="vh"> (opens in a new tab)</span>
              </a>
              . Unsubscribe anytime.
            </p>
            <p className="status" id="nl-status" role="status">
              {status}
            </p>
          </form>
        </section>
      ) : (
        <section className="nl thanks wrap" id="done" aria-labelledby="done-h">
          <h1 id="done-h" tabIndex={-1}>
            You are on the list
          </h1>
          <p className="nl-line" role="status">
            You will hear from me when the next note is ready.
          </p>
          <Link className="btn" to="/" hash="menu">
            <span>Explore the menu</span>
            <Chevron />
          </Link>
          {localReview && <p className="notice">Local preview: no email has been subscribed.</p>}
        </section>
      )}
    </main>
  );
}
