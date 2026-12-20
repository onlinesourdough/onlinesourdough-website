import { useId, useState } from "react";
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

  const [done, setDone] = useState(hasReceipt);
  usePageMetadata(isThanksPath ? "thanks" : "newsletter");

  return (
    <main id="main" className="sub-main">
      {!done ? (
        <section className="nl wrap" id="ask" aria-labelledby="h1">
          <h1 id="h1">Newsletter</h1>
          <p className="nl-line">
            Short letters from my desk on running a small business, how technology is changing the way we work,
            and what I am building and learning along the way.
          </p>
          <NewsletterForm
            onSuccess={() => {
              setDone(true);
              if (!localReview) window.history.replaceState(null, "", "/newsletter/thank-you/");
            }}
          />
        </section>
      ) : (
        <section className="nl thanks wrap" id="done" aria-labelledby="done-h">
          <h1 id="done-h" tabIndex={-1}>
            You are on the list
          </h1>
          <p className="nl-line" role="status">
            You will hear from me when the next note is ready.
          </p>
          <Link className="btn" to="/" hash="start">
            <span>See your options</span>
            <Chevron />
          </Link>
          {localReview && <p className="notice">Local preview: no email has been subscribed.</p>}
        </section>
      )}
    </main>
  );
}

export function NewsletterForm({ onSuccess }: { onSuccess: () => void }) {
  const uid = useId();
  const emailId = `${uid}-email`;
  const consentId = `${uid}-consent`;
  const statusId = `${uid}-status`;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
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
      onSuccess();
    } catch {
      setStatus("The signup could not be completed. Your email is still here. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate aria-busy={busy}>
      <label className="vh" htmlFor={emailId}>
        Email address
      </label>
      <div className="field">
        <input
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={`${consentId} ${statusId}`}
        />
        <button className="btn btn-newsletter" type="submit" disabled={busy}>
          <span>{busy ? "Subscribing…" : "Subscribe"}</span>
          <Chevron />
        </button>
      </div>
      <p className="consent" id={consentId}>
        Personally written by{" "}
        <a href="https://gustavonline.com/" target="_blank" rel="noopener noreferrer">
          Gustav<span className="vh"> (opens in a new tab)</span>
        </a>{" "}
        and Loom. Unsubscribe anytime.
      </p>
      <p className="status" id={statusId} role="status">
        {status}
      </p>
    </form>
  );
}
