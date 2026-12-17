import { ArrowIcon } from "./ArrowIcon";
import { useState, type FormEvent, type ReactNode } from "react";
import { BrandIcon } from "./BrandIcon";
import { FamilyMark } from "./FamilyMark";
import { familyHref, localReview, type FamilyBrand } from "./preview";

import { newsletterReceipt, submitNewsletter } from "./newsletter";

const labels = { onlinesourdough: "onlinesourdough", gustavonline: "gustavonline" };
const social = [
  ["YouTube", "https://www.youtube.com/@gustavonline", "youtube"],
  ["X", "https://x.com/gustavonline", "x"],
  ["LinkedIn", "https://www.linkedin.com/in/gustavandersonn/", "linkedin"],
  ["GitHub", "https://github.com/gustavonline", "github"],
];

type FooterCredit = { prefix: string; name: string; href: string; suffix?: string; italic?: boolean };

export function FamilyFooter({ brand, credit }: { brand: FamilyBrand; credit?: FooterCredit }) {
  const creditText = credit && <>{credit.prefix}{" "}<a href={credit.href} target="_blank" rel="noopener noreferrer">{credit.name}</a>{credit.suffix ? ` ${credit.suffix}` : ""}</>;
  return (
    <div className="family-footer">
      <nav className="family-sites" aria-label="My other sites">
        {(Object.keys(labels) as (keyof typeof labels)[])
          .filter((key) => key !== brand)
          .map((key) => (
            <a key={key} href={familyHref(key)} target="_blank" rel="noopener noreferrer">
              <span className="family-site-mark"><FamilyMark brand={key} /></span>
              <span className="brand-name-token" data-brand-name={key}>{labels[key]}</span> <span aria-hidden="true"><ArrowIcon /></span>
            </a>
          ))}
      </nav>
      <div className="family-footer-details">
        <nav className="family-social" aria-label="Social profiles">
          {social.map(([label, href, icon]) => (
            <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
              <BrandIcon name={icon} />
            </a>
          ))}
        </nav>
        <p className="family-footer-meta">
          {brand === "gustavonline" ? "VAT: DK46128435" : (
            <>Part of <a href={familyHref("gustavonline")} target="_blank" rel="noopener noreferrer"><span className="brand-name-token" data-brand-name="gustavonline">gustavonline</span></a></>
          )}
        </p>
        {credit && <p className="family-footer-credit">{credit.italic ? <em>{creditText}</em> : creditText}</p>}
      </div>
    </div>
  );
}

export function NewsletterContent({ brand, children }: { brand: FamilyBrand; children?: ReactNode }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const thanks = typeof window !== "undefined" && window.location.pathname.replace(/\/$/, "").endsWith("/thank-you");
  const subscribed = thanks && newsletterReceipt();
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const email = String(new FormData(event.currentTarget).get("email") ?? "");
      await submitNewsletter(email, brand);
      window.location.assign("/newsletter/thank-you/");
    } catch {
      setError("The signup could not be completed. Your email is still here. Please try again.");
      setPending(false);
    }
  };
  if (thanks) return <section className="family-newsletter family-thanks">
    <h1>{subscribed ? "You are on the list" : "Notes from the work"}</h1>
    <p>{subscribed ? "You will hear from me when the next note is ready." : "Sign up to receive my next note."}</p>
    <a className="family-button" href={subscribed ? (brand === "onlinesourdough" ? "/#start" : "/") : "/newsletter"}>
      {subscribed ? (brand === "onlinesourdough" ? "See your options" : `Back to ${brand}`) : "Subscribe"} <span aria-hidden="true"><ArrowIcon /></span>
    </a>
    {localReview && <p className="review-notice">Local preview. No email has been subscribed.</p>}
  </section>;
  return <>
    <section className="family-newsletter" aria-labelledby="newsletter-title">
      <h1 id="newsletter-title">Notes from<br />the work</h1>
      <p className="newsletter-byline">My newsletter. I am Gustav.</p>
      <p>Get ideas and lessons from my projects with data, AI and software. Take what fits the work you are doing.</p>
      <form className="family-signup" onSubmit={submit} aria-busy={pending}>
        <label htmlFor="newsletter-email">Email address</label>
        <div className="family-form-row">
          <input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required aria-describedby="newsletter-consent newsletter-status" />
          <button className="family-button" disabled={pending} type="submit">{pending ? "Subscribing…" : "Subscribe"}</button>
        </div>
        <p id="newsletter-consent">One newsletter from gustavonline. Unsubscribe anytime.</p>
        <p id="newsletter-status" role="status">{error}</p>
        {localReview && <p className="review-notice">Local preview. This form does not send your email.</p>}
      </form>
    </section>
    {children}
  </>;
}
