import React, { useRef, useState } from "react";
import { FiMail, FiLinkedin, FiGithub, FiMapPin, FiCopy, FiCheck, FiBriefcase } from "react-icons/fi";
import { SiMedium } from "react-icons/si";
import PageHeader from "../components/ui/PageHeader";
import ActionLink from "../components/ui/ActionLink";
import { profile } from "../data/profile";
import "./contact.css";

const subject = encodeURIComponent("Opportunity for Aakash Srinivasan");

// There is no server-side form handler configured for this site, so this page
// links directly to email and profiles instead of presenting a form that could
// not actually deliver a message.
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Contact"
        title="Let us talk"
        lead="I am open to opportunities building enterprise and cross-platform mobile applications. Email is the fastest way to reach me."
      />

      <div className="contact-grid">
        <section className="card contact-primary reveal" aria-labelledby="email-title">
          <FiMail aria-hidden="true" className="contact-primary__icon" />
          <h2 id="email-title">Email</h2>
          <p className="contact-primary__address">{profile.email}</p>
          <div className="contact-primary__actions">
            <ActionLink
              href={`mailto:${profile.email}?subject=${subject}`}
              variant="primary"
              icon={<FiMail aria-hidden="true" />}
            >
              Send an email
            </ActionLink>
            <button type="button" className="btn btn--ghost" onClick={copyEmail}>
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              <span>{copied ? "Copied" : "Copy address"}</span>
            </button>
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied to the clipboard" : ""}
          </p>
        </section>

        <ul className="contact-list">
          <li className="card reveal">
            <FiLinkedin aria-hidden="true" />
            <div>
              <h2>LinkedIn</h2>
              <a href={profile.social.linkedin.url} target="_blank" rel="noopener noreferrer">
                Aakash Srinivasan
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
          <li className="card reveal">
            <FiGithub aria-hidden="true" />
            <div>
              <h2>GitHub</h2>
              <a href={profile.social.github.url} target="_blank" rel="noopener noreferrer">
                Aakash-Srinivasan
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
          <li className="card reveal">
            <SiMedium aria-hidden="true" />
            <div>
              <h2>Medium</h2>
              <a href={profile.social.medium.url} target="_blank" rel="noopener noreferrer">
                @aakash4367595
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
          <li className="card reveal">
            <FiMapPin aria-hidden="true" />
            <div>
              <h2>Location</h2>
              <p>{profile.location}</p>
            </div>
          </li>
          <li className="card reveal">
            <FiBriefcase aria-hidden="true" />
            <div>
              <h2>Availability</h2>
              <p>{profile.availability}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
