import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import ActionLink from "../components/ui/ActionLink";
import SectionHeading from "../components/ui/SectionHeading";
import { FiGithub, FiBriefcase, FiExternalLink } from "react-icons/fi";
import { profile, companies, githubAccounts } from "../data/profile";
import { skillGroups } from "../data/skills";
import portrait from "../Assets/People/aakash-portrait.webp";
import "./about.css";

const GitHubActivity = lazy(() => import("../components/GitHubActivity"));

// Loads the third-party contribution calendar only when it scrolls into view.
function LazyActivity({ username }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || active) return undefined;
    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div ref={ref} className="activity">
      {active ? (
        <Suspense fallback={<p className="muted">Loading activity...</p>}>
          <GitHubActivity username={username} />
        </Suspense>
      ) : (
        <p className="muted">GitHub activity loads as you scroll.</p>
      )}
    </div>
  );
}

export default function About() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="About"
        title="Background and expertise"
        lead="A software engineer who specializes in reliable, secure, cross-platform React Native applications."
      />

      <section className="about-intro reveal" aria-labelledby="bio-title">
        <figure className="about-portrait">
          <img
            src={portrait}
            alt="Portrait of Aakash Srinivasan"
            width="320"
            height="320"
            decoding="async"
          />
          <figcaption>
            <strong>{profile.name}</strong>
            <span>{profile.title}</span>
          </figcaption>
        </figure>

        <div className="prose about-bio">
          <h2 id="bio-title">About me</h2>
          <p>
            I am {profile.name}, a software engineer with{" "}
            {profile.experienceYears.professionalInline} years of professional
            experience, including {profile.experienceYears.reactNative} years of
            cross-platform mobile development for iOS and Android with React Native.
            I hold a {profile.education.degree} from{" "}
            {profile.education.institution}.
          </p>
          <p>
            I currently work as a React Native Developer at{" "}
            {companies.appInnovation.name}, {companies.appInnovation.city}. I began by
            fixing bugs and delivering features for Actavivo, a client application
            already in production, and then moved to TeleMedix, an AI-enabled digital
            healthcare platform, where I contribute as part of the mobile development
            team. Before that, I worked at {companies.plattr.name} as a React Native
            Developer in Research &amp; Development, building client applications
            and deepening my experience in UI development and API integration. I
            began my career with a software development internship at{" "}
            {companies.pratian.name}.
          </p>
          <p>
            I am comfortable owning the React Native application lifecycle end to end:
            building an application from scratch, then carrying it through to release
            by configuring production builds for the Apple App Store and Google Play
            and managing beta distribution through TestFlight and Play Store testing
            tracks.
          </p>
          <dl className="about-facts">
            <div>
              <dt>Currently</dt>
              <dd>{companies.appInnovation.name}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Healthcare, AI integration, native SDKs, mobile security</dd>
            </div>
          </dl>
          <div className="page-actions">
            <ActionLink to="/experience" variant="primary">
              View experience
            </ActionLink>
            <ActionLink to="/contact" variant="ghost">
              Contact me
            </ActionLink>
          </div>
        </div>
      </section>

      <section id="expertise" className="section section--flush" aria-labelledby="expertise-title">
        <SectionHeading
          eyebrow="Technical expertise"
          title="Skills by area"
          lead="Filled tags are tools I use day to day across projects. Outlined tags are tools I have used on projects or in professional work."
          id="expertise-title"
        />
        <div className="grid grid--3">
          {skillGroups.map((group) => (
            <div key={group.id} className="card expertise-card reveal">
              <h3>{group.title}</h3>
              <ul className="tag-list" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={`tag ${item.level === "core" ? "tag--core" : "tag--also"}`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--flush" aria-labelledby="activity-title">
        <SectionHeading
          title="GitHub Development Activity"
          lead="Development contributions across personal projects and professional engineering work."
          id="activity-title"
        />
        <div className="activity-grid">
          {githubAccounts.map((account) => {
            const Icon = account.id === "personal" ? FiGithub : FiBriefcase;
            return (
              <article
                key={account.id}
                className="activity-card reveal"
                aria-labelledby={`activity-${account.id}`}
              >
                <header className="activity-card__head">
                  <span className="activity-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="activity-card__titles">
                    <h3 id={`activity-${account.id}`}>{account.title}</h3>
                    <p>{account.username}</p>
                  </div>
                  <span className={`activity-card__badge activity-card__badge--${account.id}`}>
                    {account.badge}
                  </span>
                </header>
                <LazyActivity username={account.username} />
                <a
                  className="activity-card__link"
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View GitHub Profile</span>
                  <FiExternalLink aria-hidden="true" />
                  <span className="sr-only"> for {account.username} (opens in a new tab)</span>
                </a>
              </article>
            );
          })}
        </div>
        <p className="muted activity-note">
          Counts come straight from GitHub and are not edited. They include public
          contributions only, unless an account has private contributions enabled on its
          profile.
        </p>
      </section>
    </div>
  );
}
