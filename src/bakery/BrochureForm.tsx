import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { fermentaryBrochureUrl } from "../config/site-data";
import { postFermentarySignup } from "../features/fermentary/subscribe";
import { localReview, previewSignup } from "../family/preview";
import { Chevron } from "./BakeryIcons";

const PUBLIC_HOSTS = new Set(["onlinesourdough.com", "www.onlinesourdough.com"]);

export function BrochureForm({
  idPrefix,
  variant = "inline",
  onDone,
}: {
  idPrefix: string;
  variant?: "inline" | "split" | "invite";
  onDone?: () => void;
}) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [done, setDone] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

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

    const host = typeof window !== "undefined" ? window.location.hostname : "";
    const previewMode = localReview || !PUBLIC_HOSTS.has(host);

    try {
      if (previewMode) {
        await previewSignup();
        setIsPreview(true);
        setDone(true);
        onDone?.();
        requestAnimationFrame(() => doneRef.current?.focus());
        return;
      }

      await postFermentarySignup(trimmed);
      setDone(true);
      onDone?.();
      window.location.assign(fermentaryBrochureUrl);
    } catch {
      setStatus("Your signup could not be completed. Your email is still here. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done && variant !== "split") {
    return (
      <div className={variant === "invite" ? "invite-done" : "phero-done"}>
        {variant === "invite" ? (
          <h2 ref={doneRef} tabIndex={-1}>Thank you. Your brochure is ready.</h2>
        ) : (
          <p role="status">
            <strong>Thank you. Your brochure is ready.</strong> Check your inbox for the welcome email and a link back.
          </p>
        )}
        {variant === "invite" && (
          <p role="status">Taking you to the brochure in Notion. Check your inbox for the welcome email and a link back.</p>
        )}
        <a className="btn" href={fermentaryBrochureUrl} target="_blank" rel="noopener noreferrer">
          <span>Open the brochure in Notion</span>
          <Chevron />
          <span className="vh"> (opens in a new tab)</span>
        </a>
        {isPreview && (
          <p>
            <span className="notice">Local preview: no email was sent, and this page does not redirect.</span>
          </p>
        )}
      </div>
    );
  }

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate aria-busy={busy}>
      <label className="vh" htmlFor={`${idPrefix}-email`}>
        Email address
      </label>
      <div className="field">
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={`${idPrefix}-consent ${idPrefix}-status`}
        />
        <button className="btn" type="submit" disabled={busy}>
          <span>{busy ? "Sending…" : "Send me the brochure"}</span>
          <Chevron />
        </button>
      </div>
      <p className="consent" id={`${idPrefix}-consent`}>
        Sign up for Gustav’s newsletter and get the Fermentary brochure. Unsubscribe anytime.
      </p>
      <p className="status" id={`${idPrefix}-status`} role="status">
        {status}
      </p>
    </form>
  );
}
